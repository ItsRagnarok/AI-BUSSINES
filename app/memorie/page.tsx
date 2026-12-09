"use client";

import { useCallback, useEffect, useState } from "react";
import { Shell } from "@/components/Shell";
import { useBusiness } from "@/components/BusinessProvider";
import { MEMORY_KINDS } from "@/lib/types";

interface Memory {
  id: string;
  kind: string;
  title: string;
  content: string;
  status: "deschis" | "inchis";
  due_date: string | null;
  pinned: boolean;
  source: string;
  business_id: string | null;
  created_at: string;
}

const HINTS: Record<string, string> = {
  profil: "Ce e proiectul sau clientul, ce faci tu acolo, cifrele reale pe care le știi (clienți, venituri, prețuri).",
  obiectiv: "Ex: „3 clienți noi de mentenanță până la 31 martie”",
  decizie: "Ex: „Renunț la Facebook Ads, mă concentrez pe LinkedIn outreach — CAC prea mare (900 lei)”",
  experiment: "Ex: „Cold email 200 firme, 4% reply, 3 demo-uri, 1 client”",
  lectie: "Ex: „Din interviul X: învață marketing — poți angaja pe cineva pentru cifre, dar nu pentru distribuție”",
  fapt: "Orice alt context util: furnizori, parteneri, constrângeri.",
};

export default function MemoryPage() {
  const [items, setItems] = useState<Memory[]>([]);
  const [filter, setFilter] = useState("toate");
  const [kind, setKind] = useState("profil");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { businesses, current } = useBusiness();
  // Afacerea unei memorii noi: cea aleasă acum, sau „general” (despre tine).
  const [target, setTarget] = useState<string>("");
  useEffect(() => setTarget(current?.id ?? ""), [current?.id]);
  const businessName = (id: string | null) => (id ? (businesses.find((b) => b.id === id)?.name ?? "?") : null);

  const load = useCallback(async () => {
    const res = await fetch(`/api/memories${current ? `?business=${current.id}` : ""}`);
    if (res.ok) setItems((await res.json()).memories ?? []);
  }, [current]);

  useEffect(() => {
    load();
  }, [load]);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/memories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, title, content, status: open ? "deschis" : "inchis", business_id: target || null }),
    });
    if (!res.ok) {
      setError((await res.json()).error);
      return;
    }
    setTitle("");
    setContent("");
    setOpen(false);
    load();
  }

  async function patch(id: string, data: Partial<Memory>) {
    await fetch("/api/memories", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, ...data }) });
    load();
  }

  async function remove(id: string) {
    if (!confirm("Ștergi această înregistrare?")) return;
    await fetch(`/api/memories?id=${id}`, { method: "DELETE" });
    load();
  }

  const openItems = items.filter((m) => m.status === "deschis");
  const shown = filter === "toate" ? items : filter === "deschise" ? openItems : items.filter((m) => m.kind === filter);

  return (
    <Shell>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl px-4 py-6">
          <h1 className="text-xl font-semibold">Memorie de business</h1>
          <p className="mt-1 text-sm text-muted">
            Ce știe advisorul despre tine: afaceri, obiective, decizii, experimente și lecții. Profilul, obiectivele și tot ce e „în așteptare” intră în fiecare răspuns.
            Restul e căutat după relevanță. Advisorul adaugă singur aici deciziile și rezultatele pe care i le spui.
          </p>
          <p className="mt-2 text-sm text-muted">
            {current ? (
              <>
                Afișez memoria pentru <b className="text-fg">{current.name}</b> plus ce e general (despre tine). Celelalte afaceri nu apar aici și nici în sfaturile pentru {current.name}.
              </>
            ) : (
              <>Afișez memoria tuturor afacerilor. Alege o afacere din stânga ca să vezi doar ce ține de ea.</>
            )}
          </p>

          {openItems.length > 0 && (
            <div className="mt-4 rounded-xl border border-line bg-panel-2 p-3 text-sm">
              <b>{openItems.length}</b> decizii/experimente în așteptare. Advisorul te va întreba de ele și te ajută să le deblochezi.
            </div>
          )}

          <form onSubmit={add} className="mt-6 grid gap-3 rounded-xl border border-line bg-panel p-4">
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(MEMORY_KINDS).map(([k, label]) => (
                <button
                  type="button"
                  key={k}
                  onClick={() => setKind(k)}
                  className={`rounded-full border px-3 py-1 text-xs ${kind === k ? "border-accent bg-accent text-accent-fg" : "border-line text-muted"}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Titlu scurt"
              className="rounded-lg border border-line bg-ink px-3 py-2 text-sm outline-none focus:border-accent-2"
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={3}
              placeholder={HINTS[kind]}
              className="rounded-lg border border-line bg-ink px-3 py-2 text-sm outline-none focus:border-accent-2"
            />
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="rounded-lg border border-line bg-ink px-2 py-1.5 text-xs outline-none focus:border-accent-2"
                title="De care afacere ține"
              >
                <option value="">General (despre tine)</option>
                {businesses.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              {(kind === "decizie" || kind === "experiment") && (
                <label className="flex items-center gap-2 text-xs text-muted">
                  <input type="checkbox" checked={open} onChange={(e) => setOpen(e.target.checked)} /> În așteptare (de urmărit / deblocat)
                </label>
              )}
              <button disabled={!title.trim() || !content.trim()} className="btn-primary rounded-lg px-4 py-2 text-sm font-semibold">
                Salvează
              </button>
              {error && <span className="text-sm text-err">{error}</span>}
            </div>
          </form>

          <div className="mt-6 flex flex-wrap gap-1.5 text-xs">
            {[["toate", "Toate"], ["deschise", "În așteptare"], ...Object.entries(MEMORY_KINDS)].map(([k, label]) => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={`rounded-full border px-3 py-1 ${filter === k ? "border-accent bg-accent text-accent-fg" : "border-line text-muted"}`}
              >
                {label}
              </button>
            ))}
          </div>

          <ul className="mt-4 flex flex-col gap-2">
            {shown.length === 0 && <li className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">Nimic aici încă. Începe cu profilul afacerii tale.</li>}
            {shown.map((m) => (
              <li key={m.id} className="rounded-xl border border-line bg-panel p-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span className="rounded bg-panel-2 px-2 py-0.5 text-fg-soft">{MEMORY_KINDS[m.kind] ?? m.kind}</span>
                  <select
                    value={m.business_id ?? ""}
                    onChange={(e) => patch(m.id, { business_id: e.target.value || null })}
                    className={`rounded border px-1.5 py-0.5 text-[11px] outline-none ${m.business_id ? "border-line bg-panel-2 text-fg-soft" : "border-line bg-ink text-muted"}`}
                    title="Afacerea acestei memorii"
                    aria-label={`Afacere: ${businessName(m.business_id) ?? "general"}`}
                  >
                    <option value="">General</option>
                    {businesses.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                  {m.status === "deschis" && <span className="rounded bg-warn/10 px-2 py-0.5 text-warn">în așteptare</span>}
                  {m.pinned && <span className="text-[10px] uppercase tracking-wide text-muted">fixat</span>}
                  {m.source === "ai" && <span className="text-[10px] uppercase tracking-wide text-muted" title="Salvat de advisor">AI</span>}
                  <span>{m.created_at.slice(0, 10)}</span>
                  <span className="ml-auto flex gap-3">
                    {(m.kind === "decizie" || m.kind === "experiment") && (
                      <button onClick={() => patch(m.id, { status: m.status === "deschis" ? "inchis" : "deschis" })} className="hover:text-fg">
                        {m.status === "deschis" ? "✓ Rezolvat" : "Redeschide"}
                      </button>
                    )}
                    <button onClick={() => patch(m.id, { pinned: !m.pinned })} className="hover:text-fg">
                      {m.pinned ? "Desprinde" : "Fixează"}
                    </button>
                    <button onClick={() => remove(m.id)} className="hover:text-err">
                      Șterge
                    </button>
                  </span>
                </div>
                <div className="mt-2 text-sm font-medium">{m.title}</div>
                <div className="mt-1 whitespace-pre-wrap text-sm text-fg-soft">{m.content}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}
