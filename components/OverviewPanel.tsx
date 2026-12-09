"use client";

import Link from "next/link";
import { SPECIALIST_META } from "@/lib/types";
import { IconBolt, IconCheck, IconCircle, IconSparkle } from "./Icons";
import type { Overview } from "./useOverview";
import { LivePanel, type Live } from "./LiveActivity";
import { CreditsCard } from "./CreditsCard";

const KB_TILES = ["sales", "marketing", "strategy", "ecommerce", "finance", "psychology"];

export function OverviewPanel({
  overview,
  onResolve,
  onAsk,
  live,
}: {
  overview: Overview | null;
  onResolve: (id: string) => void;
  onAsk: (prompt: string) => void;
  live?: Live;
}) {
  const s = overview?.stats;
  return (
    <div className="flex flex-col gap-4">
      <LivePanel live={live} />

      <CreditsCard refresh={overview} />

      <section className="card p-4">
        <h3 className="mb-3 text-base font-semibold">Dashboard rapid</h3>
        <div className="grid grid-cols-3 gap-2">
          <Stat value={s?.documents} label="Documente" icon="📚" />
          <Stat value={s?.memories} label="În memorie" icon="🧭" />
          <Stat value={s?.openItems} label="În așteptare" icon="⏳" highlight={(s?.openItems ?? 0) > 0} />
        </div>
      </section>

      <section className="card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-base font-semibold">
            <IconBolt className="h-4 w-4 text-amber-300" /> Acțiuni de deblocat
          </h3>
          <Link href="/memorie" className="text-xs text-accent-2 hover:underline">
            Vezi toate →
          </Link>
        </div>
        {overview && overview.openItems.length === 0 && overview.goals.length === 0 && (
          <p className="text-sm text-muted">
            Nimic în așteptare. Adaugă în <Link href="/memorie" className="text-accent-2 underline">Memorie</Link> profilul afacerii și obiectivele, ca sfaturile să fie personalizate.
          </p>
        )}
        <ul className="flex flex-col gap-2">
          {overview?.openItems.map((item) => (
            <li key={item.id} className="flex items-start gap-2 text-sm">
              <button onClick={() => onResolve(item.id)} className="mt-0.5 text-muted hover:text-emerald-400" title="Marchează rezolvat">
                <IconCircle />
              </button>
              <button onClick={() => onAsk(`Ajută-mă să deblochez decizia „${item.title}”. Ce recomanzi și ce informație îmi lipsește?`)} className="text-left text-[#d9daf3] hover:text-white">
                {item.title}
              </button>
            </li>
          ))}
          {overview?.goals.map((g) => (
            <li key={g.id} className="flex items-start gap-2 text-sm">
              <span className="mt-0.5 text-accent-2">
                <IconCheck />
              </span>
              <button onClick={() => onAsk(`Cum stau față de obiectivul „${g.title}”? Ce ar trebui să fac săptămâna asta ca să-l ating?`)} className="text-left text-[#d9daf3] hover:text-white">
                🎯 {g.title}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Bibliotecă</h3>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] text-emerald-300">{s?.chunks ?? 0} fragmente</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {KB_TILES.map((k) => (
            <Link key={k} href="/biblioteca" data-tilt="9" className="fx block rounded-xl border border-line bg-panel-2/60 px-1 py-2.5 text-center hover:border-accent/60">
              <div className="text-xl">{SPECIALIST_META[k].emoji}</div>
              <div className="mt-1 truncate text-[11px] text-[#cfd0ee]">{SPECIALIST_META[k].name.split(" ")[0]}</div>
              <div className="text-[10px] text-muted">{overview?.categories[k] ?? 0} doc.</div>
            </Link>
          ))}
        </div>
        {(s?.expertModules ?? 0) > 0 && (
          <div className="mt-2 flex items-center justify-between rounded-xl border border-accent/30 bg-accent/10 px-3 py-2 text-xs">
            <span className="text-[#dcd8ff]">🎓 {s?.expertModules} module expert</span>
            <span className="text-muted">{s?.sources ?? 0} surse verificate</span>
          </div>
        )}
      </section>

      <section className="card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-base font-semibold">
            <IconSparkle className="h-4 w-4 text-accent-2" /> Instrumente
          </h3>
        </div>
        <ul className="flex flex-col gap-2 text-sm">
          <Tool on label="Căutare web" />
          <Tool on label="Calcul financiar" />
          <Tool on label="Motor de decizie" />
          <Tool on label="Memorie de business" />
          <Tool on label="Avocatul diavolului" />
          <Tool on={Boolean(overview?.tools.semanticSearch)} label="Căutare semantică" hint="necesită VOYAGE_API_KEY" />
        </ul>
      </section>
    </div>
  );
}

function Stat({ value, label, icon, highlight }: { value?: number; label: string; icon: string; highlight?: boolean }) {
  return (
    <div data-tilt="9" className={`fx rounded-xl border p-2.5 ${highlight ? "border-amber-400/40 bg-amber-400/10" : "border-line bg-panel-2/60"}`}>
      <div className="text-base">{icon}</div>
      <div className="mt-1 text-xl font-semibold">{value ?? "–"}</div>
      <div className="text-[11px] text-muted">{label}</div>
    </div>
  );
}

function Tool({ on, label, hint }: { on: boolean; label: string; hint?: string }) {
  return (
    <li className="flex items-center gap-2">
      <span className={on ? "text-emerald-400" : "text-muted"}>{on ? <IconCheck /> : <IconCircle />}</span>
      <span className={on ? "" : "text-muted"}>{label}</span>
      {!on && hint && <span className="ml-auto text-[10px] text-muted">{hint}</span>}
    </li>
  );
}
