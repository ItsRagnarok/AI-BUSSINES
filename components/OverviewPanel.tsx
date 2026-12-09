"use client";

import Link from "next/link";
import { SPECIALIST_META } from "@/lib/types";
import { IconCheck, IconCircle } from "./Icons";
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
    <div className="flex flex-col gap-6">
      <LivePanel live={live} />

      <CreditsCard refresh={overview} />

      <section>
        <h3 className="panel-title">Pe scurt</h3>
        <div className="grid grid-cols-3 divide-x divide-line rounded-xl border border-line bg-panel">
          <Stat value={s?.documents} label="Documente" />
          <Stat value={s?.memories} label="În memorie" />
          <Stat value={s?.openItems} label="În așteptare" highlight={(s?.openItems ?? 0) > 0} />
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between">
          <h3 className="panel-title">De deblocat</h3>
          <Link href="/memorie" className="mb-3 text-xs text-muted hover:text-fg">
            Vezi toate →
          </Link>
        </div>
        {overview && overview.openItems.length === 0 && overview.goals.length === 0 && (
          <p className="text-sm text-muted">
            Nimic în așteptare. Adaugă în <Link href="/memorie" className="text-fg underline">Memorie</Link> profilul afacerii și obiectivele, ca sfaturile să fie personalizate.
          </p>
        )}
        <ul className="flex flex-col gap-2">
          {overview?.openItems.map((item) => (
            <li key={item.id} className="flex items-start gap-2 text-sm">
              <button onClick={() => onResolve(item.id)} className="mt-0.5 text-muted hover:text-ok" title="Marchează rezolvat">
                <IconCircle />
              </button>
              <button onClick={() => onAsk(`Ajută-mă să deblochez decizia „${item.title}”. Ce recomanzi și ce informație îmi lipsește?`)} className="text-left text-fg-soft hover:text-fg">
                {item.title}
              </button>
            </li>
          ))}
          {overview?.goals.map((g) => (
            <li key={g.id} className="flex items-start gap-2 text-sm">
              <span className="mt-0.5 text-muted">
                <IconCheck />
              </span>
              <button onClick={() => onAsk(`Cum stau față de obiectivul „${g.title}”? Ce ar trebui să fac săptămâna asta ca să-l ating?`)} className="text-left text-fg-soft hover:text-fg">
                {g.title}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="flex items-center justify-between">
          <h3 className="panel-title">Bibliotecă</h3>
          <span className="mb-3 text-[11px] text-muted">{s?.chunks ?? 0} fragmente</span>
        </div>
        <ul className="divide-y divide-line rounded-xl border border-line bg-panel text-sm">
          {KB_TILES.map((k) => (
            <li key={k}>
              <Link href="/biblioteca" className="flex items-center justify-between px-3 py-2 hover:bg-panel-2">
                <span className="text-fg-soft">{SPECIALIST_META[k].name}</span>
                <span className="tabular-nums text-muted">{overview?.categories[k] ?? 0}</span>
              </Link>
            </li>
          ))}
        </ul>
        {(s?.expertModules ?? 0) > 0 && (
          <p className="mt-2 px-1 text-xs text-muted">
            {s?.expertModules} module expert · {s?.sources ?? 0} surse verificate
          </p>
        )}
      </section>

      <section>
        <h3 className="panel-title">Instrumente</h3>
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

function Stat({ value, label, highlight }: { value?: number; label: string; highlight?: boolean }) {
  return (
    <div className="px-3 py-3">
      <div className={`text-xl font-semibold tabular-nums ${highlight ? "text-warn" : ""}`}>{value ?? "–"}</div>
      <div className="mt-0.5 text-[11px] text-muted">{label}</div>
    </div>
  );
}

function Tool({ on, label, hint }: { on: boolean; label: string; hint?: string }) {
  return (
    <li className="flex items-center gap-2">
      <span className={on ? "text-fg-soft" : "text-muted"}>{on ? <IconCheck /> : <IconCircle />}</span>
      <span className={on ? "" : "text-muted"}>{label}</span>
      {!on && hint && <span className="ml-auto text-[10px] text-muted">{hint}</span>}
    </li>
  );
}
