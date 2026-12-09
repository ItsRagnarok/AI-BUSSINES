"use client";

import { useCallback, useEffect, useState } from "react";
import { Shell } from "@/components/Shell";
import { useIdentity } from "@/components/IdentityProvider";
import { SPECIALIST_META } from "@/lib/types";

interface Doc {
  id: string;
  title: string;
  source: string;
  specialist: string;
  char_count: number;
  chunk_count: number;
  category?: string | null;
  layer?: string | null;
  updated_at: string;
}

const CATEGORIES = [
  "general",
  "sales",
  "marketing",
  "strategy",
  "ecommerce",
  "finance",
  "psychology",
];

async function extractText(file: File): Promise<string> {
  if (file.name.toLowerCase().endsWith(".pdf")) {
    // PDF-ul e citit în browser: pe server ajunge doar textul (mult mai mic).
    const { extractText: pdfText, getDocumentProxy } = await import("unpdf");
    const pdf = await getDocumentProxy(
      new Uint8Array(await file.arrayBuffer()),
    );
    const { text } = await pdfText(pdf, { mergePages: true });
    return text;
  }
  return file.text();
}

export default function LibraryPage() {
  const [docs, setDocs] = useState<Doc[]>([]);
  const [filter, setFilter] = useState("toate");
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [specialist, setSpecialist] = useState("general");
  const [pasted, setPasted] = useState("");
  const [status, setStatus] = useState<{
    kind: "ok" | "err" | "info";
    text: string;
  } | null>(null);
  const [busy, setBusy] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [sync, setSync] = useState<{
    kind: "ok" | "err";
    text: string;
    details?: string[];
  } | null>(null);

  async function syncLibrary() {
    setSyncing(true);
    setSync(null);
    try {
      const res = await fetch("/api/admin/sync-library", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? `Eroare ${res.status}`);
      const docs = data.documents as {
        title: string;
        status: string;
        chunks: number;
        error?: string;
      }[];
      const count = (s: string) => docs.filter((d) => d.status === s).length;
      setSync({
        kind: data.errors > 0 ? "err" : "ok",
        text: `${data.sources} surse · ${count("nou")} documente noi, ${count("actualizat")} actualizate, ${count("neschimbat")} neschimbate · ${data.newChunks} fragmente noi${data.errors > 0 ? ` · ${data.errors} erori` : ""}`,
        details: docs
          .filter((d) => d.status !== "neschimbat")
          .map(
            (d) =>
              `${d.status}: ${d.title}${d.error ? ` (${d.error})` : ` (${d.chunks} fragm.)`}`,
          ),
      });
      await load();
    } catch (err) {
      setSync({
        kind: "err",
        text: err instanceof Error ? err.message : String(err),
      });
    } finally {
      setSyncing(false);
    }
  }

  const load = useCallback(async () => {
    const res = await fetch("/api/documents");
    if (res.ok) setDocs((await res.json()).documents ?? []);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function upload(e: React.FormEvent) {
    e.preventDefault();
    if (!file && !pasted.trim()) return;
    setBusy(true);
    try {
      setStatus({
        kind: "info",
        text: file ? "Extrag textul…" : "Pregătesc textul…",
      });
      const text = file ? await extractText(file) : pasted;
      setStatus({
        kind: "info",
        text: `Indexez ${Math.round(text.length / 1000)}k caractere… (o carte poate dura un minut)`,
      });
      const res = await fetch("/api/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title || file?.name.replace(/\.[^.]+$/, ""),
          specialist,
          text,
          filename: file?.name,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setStatus({
        kind: "ok",
        text: json.skipped
          ? "Documentul există deja, neschimbat."
          : `Gata: ${json.chunks} fragmente indexate.`,
      });
      setFile(null);
      setTitle("");
      setPasted("");
      load();
    } catch (err) {
      setStatus({
        kind: "err",
        text: err instanceof Error ? err.message : String(err),
      });
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Ștergi documentul din bibliotecă?")) return;
    await fetch(`/api/documents?id=${id}`, { method: "DELETE" });
    load();
  }

  const shown =
    filter === "toate"
      ? docs
      : filter === "expert"
        ? docs.filter((d) => d.layer === "expert")
        : docs.filter((d) => d.specialist === filter);
  const totalChunks = docs.reduce((a, d) => a + d.chunk_count, 0);
  // Contul de test doar citește biblioteca.
  const { guest } = useIdentity();

  return (
    <Shell>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl px-4 py-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-xl font-semibold">Bibliotecă</h1>
            {!guest && (
              <button
                onClick={syncLibrary}
                disabled={syncing}
                className="rounded-lg border border-line bg-panel px-3 py-1.5 text-sm text-[#d4d5ef] hover:border-accent/60 hover:text-white disabled:opacity-50"
                title="Importă în baza de date documentele și sursele din repository (knowledge/). Ce e neschimbat e sărit."
              >
                {syncing ? "Sincronizez…" : "⟳ Sincronizează biblioteca"}
              </button>
            )}
          </div>
          <p className="mt-1 text-sm text-muted">
            Cărți, strategii, studii și notițe în care caută advisorul înainte
            să răspundă. {docs.length} documente · {totalChunks} fragmente.
          </p>

          {sync && (
            <div
              className={`mt-3 rounded-lg border px-3 py-2 text-sm ${sync.kind === "ok" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200" : "border-red-500/40 bg-red-500/10 text-red-200"}`}
            >
              <div>{sync.text}</div>
              {sync.details && sync.details.length > 0 && (
                <ul className="mt-1 list-disc pl-5 text-xs opacity-80">
                  {sync.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {!guest && (
            <form
              onSubmit={upload}
              className="mt-6 grid gap-3 rounded-xl border border-line bg-panel p-4"
            >
              <div className="text-sm font-medium">Adaugă un document</div>
              <input
                type="file"
                accept=".pdf,.md,.txt"
                onChange={(e) => {
                  const f = e.target.files?.[0] ?? null;
                  setFile(f);
                  if (f && !title) setTitle(f.name.replace(/\.[^.]+$/, ""));
                }}
                className="text-sm text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-panel-2 file:px-3 file:py-2 file:text-white"
              />
              {!file && (
                <textarea
                  value={pasted}
                  onChange={(e) => setPasted(e.target.value)}
                  rows={4}
                  placeholder="…sau lipește text aici (notițe, rezumat de carte, studiu de caz)"
                  className="rounded-lg border border-line bg-ink px-3 py-2 text-sm outline-none focus:border-accent-2"
                />
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Titlu (ex: SPIN Selling — notițe)"
                  className="rounded-lg border border-line bg-ink px-3 py-2 text-sm outline-none focus:border-accent-2"
                />
                <select
                  value={specialist}
                  onChange={(e) => setSpecialist(e.target.value)}
                  className="rounded-lg border border-line bg-ink px-3 py-2 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {SPECIALIST_META[c].emoji} {SPECIALIST_META[c].name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-3">
                <button
                  disabled={busy || (!file && !pasted.trim())}
                  className="btn-primary rounded-lg px-4 py-2 text-sm font-semibold"
                >
                  {busy ? "Se indexează…" : "Adaugă în bibliotecă"}
                </button>
                {status && (
                  <span
                    className={`text-sm ${status.kind === "err" ? "text-red-300" : status.kind === "ok" ? "text-emerald-300" : "text-muted"}`}
                  >
                    {status.text}
                  </span>
                )}
              </div>
              <p className="text-xs text-muted">
                PDF-urile scanate (imagini) nu au text extractibil. Adaugă doar
                materiale pe care ai dreptul să le folosești.
              </p>
            </form>
          )}

          <div className="mt-6 flex flex-wrap gap-1.5 text-xs">
            {["toate", "expert", ...CATEGORIES].map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full border px-3 py-1 ${filter === c ? "border-accent/60 bg-accent/20 text-white" : "border-line text-muted"}`}
              >
                {c === "toate"
                  ? "Toate"
                  : c === "expert"
                    ? "🎓 Module expert"
                    : `${SPECIALIST_META[c].emoji} ${SPECIALIST_META[c].name}`}
              </button>
            ))}
          </div>

          <ul className="mt-4 divide-y divide-line rounded-xl border border-line bg-panel">
            {shown.length === 0 && (
              <li className="p-4 text-sm text-muted">
                Niciun document încă. Rulează `npm run ingest` pentru biblioteca
                de bază sau adaugă unul mai sus.
              </li>
            )}
            {shown.map((d) => (
              <li key={d.id} className="flex items-center gap-3 p-3">
                <span className="text-lg">
                  {SPECIALIST_META[d.specialist]?.emoji ?? "📄"}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm">{d.title}</span>
                    {d.layer === "expert" && (
                      <span className="shrink-0 rounded bg-accent/20 px-1.5 py-0.5 text-[10px] text-accent-2">
                        expert
                      </span>
                    )}
                  </div>
                  <div className="truncate text-xs text-muted">
                    {d.source} · {d.chunk_count} fragmente ·{" "}
                    {Math.round(d.char_count / 1000)}k caractere
                  </div>
                </div>
                {!guest && (
                  <button
                    onClick={() => remove(d.id)}
                    className="text-xs text-muted hover:text-red-400"
                  >
                    Șterge
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}
