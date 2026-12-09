"use client";

import { SPECIALIST_META, type UsageSummary } from "@/lib/types";

// Ce se întâmplă la un răspuns, pas cu pas, din evenimentele reale trimise de
// server (nimic simulat). Apare în panoul din dreapta și, compact, în mesaj.

export type LivePhase = "rutare" | "cautare" | "raspuns" | "critic" | "gata" | "eroare";

export interface LiveTool {
  name: string;
  label: string;
  done: boolean;
}

export interface Live {
  phase: LivePhase;
  startedAt: number;
  endedAt?: number;
  specialists: string[];
  web?: boolean;
  business?: string | null;
  library?: number;
  memories?: number;
  tools: LiveTool[];
  webErrors: string[];
  critic: boolean;
  usage?: UsageSummary;
}

export function newLive(critic: boolean): Live {
  return { phase: "rutare", startedAt: Date.now(), specialists: [], tools: [], webErrors: [], critic };
}

const ORDER: LivePhase[] = ["rutare", "cautare", "raspuns", "critic", "gata"];

function state(live: Live, step: LivePhase): "done" | "active" | "todo" {
  if (live.phase === "eroare") return ORDER.indexOf(step) < ORDER.indexOf("raspuns") ? "done" : "todo";
  const at = ORDER.indexOf(live.phase);
  const i = ORDER.indexOf(step);
  if (i < at || live.phase === "gata") return "done";
  return i === at ? "active" : "todo";
}

function Dot({ s }: { s: "done" | "active" | "todo" }) {
  if (s === "done") return <span className="grid h-4 w-4 place-items-center rounded-full bg-emerald-500/20 text-[10px] text-emerald-300">✓</span>;
  if (s === "active") return <span className="h-4 w-4 animate-pulse rounded-full border-2 border-accent-2 bg-accent/30" />;
  return <span className="h-4 w-4 rounded-full border border-line" />;
}

function webSearches(live: Live): number {
  return live.tools.filter((t) => t.name === "web_search").length;
}

export function LivePanel({ live }: { live?: Live }) {
  if (!live) {
    return (
      <section className="card p-4">
        <h3 className="mb-2 text-base font-semibold">Ce se întâmplă acum</h3>
        <p className="text-sm text-muted">Când pui o întrebare, vezi aici pas cu pas cine lucrează: experții aleși, ce s-a găsit în bibliotecă, căutările web și calculele.</p>
      </section>
    );
  }
  const searches = webSearches(live);
  const calc = live.tools.filter((t) => t.name !== "web_search");
  const seconds = Math.round(((live.endedAt ?? Date.now()) - live.startedAt) / 1000);
  const running = live.phase !== "gata" && live.phase !== "eroare";
  return (
    <section className="card p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-semibold">{running ? "Ce se întâmplă acum" : "Ultimul răspuns"}</h3>
        {!running && <span className="text-[11px] text-muted">{seconds}s</span>}
      </div>
      <ol className="flex flex-col gap-3 text-sm">
        <li className="flex gap-2.5">
          <Dot s={state(live, "rutare")} />
          <div className="min-w-0 flex-1">
            <div>Aleg experții</div>
            {live.specialists.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-1">
                {live.specialists.map((s, i) => (
                  <span key={s} className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[11px] text-[#dcd8ff]">
                    {SPECIALIST_META[s]?.emoji} {SPECIALIST_META[s]?.name ?? s}
                    {i === 0 && live.specialists.length > 1 ? " · conduce" : ""}
                  </span>
                ))}
              </div>
            )}
            {live.business !== undefined && <div className="mt-1 text-[11px] text-muted">Afacere: {live.business ?? "toate"}</div>}
          </div>
        </li>
        <li className="flex gap-2.5">
          <Dot s={state(live, "cautare")} />
          <div>
            <div>Caut în bibliotecă și în memorie</div>
            {live.library !== undefined && (
              <div className="text-[11px] text-muted">
                {live.library} fragmente · {live.memories ?? 0} memorii
              </div>
            )}
          </div>
        </li>
        <li className="flex gap-2.5">
          <Dot s={state(live, "raspuns")} />
          <div className="min-w-0 flex-1">
            <div>Analizez și scriu</div>
            <div className="text-[11px] text-muted">
              Web: {live.web === undefined ? "…" : live.web ? `pornit · ${searches} ${searches === 1 ? "căutare" : "căutări"}` : "oprit"}
            </div>
            {live.webErrors.length > 0 && (
              <div className="mt-1 rounded-md border border-amber-400/40 bg-amber-500/10 px-2 py-1 text-[11px] text-amber-200">
                Căutarea web a eșuat: {[...new Set(live.webErrors)].join(", ")}
              </div>
            )}
            {calc.length > 0 && (
              <ul className="mt-1 flex flex-col gap-0.5 text-[11px] text-muted">
                {calc.map((t, i) => (
                  <li key={i}>
                    {t.done ? "✓" : "…"} {t.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
        <li className="flex gap-2.5">
          {live.critic ? <Dot s={state(live, "critic")} /> : <span className="h-4 w-4 rounded-full border border-line opacity-40" />}
          <div className={live.critic ? "" : "text-muted"}>Avocatul diavolului verifică{live.critic ? "" : " (oprit)"}</div>
        </li>
      </ol>
      {live.usage && (
        <div className="mt-3 border-t border-line pt-2 text-[11px] text-muted">
          Cost ≈ ${live.usage.total_usd.toFixed(3)} · {live.usage.calls} apeluri la model
        </div>
      )}
      {live.phase === "eroare" && <div className="mt-3 text-[11px] text-red-300">Răspunsul s-a oprit cu o eroare.</div>}
    </section>
  );
}
