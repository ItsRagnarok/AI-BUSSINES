"use client";

import { useCallback, useEffect, useState } from "react";

interface GuestCredits {
  guest: true;
  spent: number;
  budget: number;
}

interface Credits {
  today: number;
  month: number;
  total: number;
  requests: number;
  balance: { amount_usd: number; set_at: string } | null;
  spentSince: number;
  remaining: number | null;
}

const BILLING_URL = "https://platform.claude.com/settings/billing";

const usd = (v: number) => `$${v < 10 ? v.toFixed(2) : v.toFixed(1)}`;

// Credite Claude API: soldul nu se poate citi din API, deci îl introduci din
// Console, iar aici se scade ce a consumat aplicația de atunci.
export function CreditsCard({ refresh }: { refresh?: unknown }) {
  const [credits, setCredits] = useState<Credits | null>(null);
  const [guest, setGuest] = useState<GuestCredits | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/credits").catch(() => null);
    if (!res) return;
    const json = await res.json().catch(() => null);
    if (!res.ok) setError(json?.error ?? res.statusText);
    else {
      setError(null);
      if (json?.guest) setGuest(json);
      else setCredits(json);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, refresh]);

  async function setBalance() {
    const raw = window.prompt(
      "Cât credit ai acum în Claude Console (Billing → Credit balance), în dolari?\nDe exemplu: 25.40\nLasă gol ca să ștergi soldul.",
      credits?.remaining != null ? credits.remaining.toFixed(2) : "",
    );
    if (raw === null) return;
    const trimmed = raw.trim().replace(",", ".").replace("$", "");
    const res = await fetch("/api/credits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: trimmed === "" ? null : Number(trimmed) }),
    });
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      alert(json.error ?? "Nu am putut salva soldul.");
      return;
    }
    load();
  }

  if (guest) {
    const left = Math.max(0, guest.budget - guest.spent);
    const pct = Math.min(100, (guest.spent / guest.budget) * 100);
    return (
      <section className="card p-4">
        <h3 className="mb-3 text-base font-semibold">Limita contului de test</h3>
        <div className="text-2xl font-semibold text-white">{usd(left)}</div>
        <div className="text-[11px] text-muted">
          rămași din {usd(guest.budget)} · folosiți {usd(guest.spent)}
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/60">
          <div className="h-full bg-white/70" style={{ width: `${pct}%` }} />
        </div>
      </section>
    );
  }

  const c = credits;
  const avg = c && c.requests > 0 ? c.total / c.requests : null;
  const low = c?.remaining != null && c.remaining < 5;

  return (
    <section className="card p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-semibold">💳 Credite Claude API</h3>
        <a href={BILLING_URL} target="_blank" rel="noreferrer" className="text-xs text-accent-2 hover:underline">
          Console ↗
        </a>
      </div>

      {error && <p className="text-xs text-red-300">{error}</p>}

      {c && (
        <>
          {c.remaining != null && c.balance ? (
            <div className={`mb-3 rounded-xl border px-3 py-2 ${low ? "border-amber-400/40 bg-amber-500/10" : "border-line bg-ink/40"}`}>
              <div className={`text-2xl font-semibold ${low ? "text-amber-200" : "text-white"}`}>≈ {usd(c.remaining)}</div>
              <div className="text-[11px] text-muted">
                rămași, estimat: {usd(c.balance.amount_usd)} pe{" "}
                {new Date(c.balance.set_at).toLocaleDateString("ro-RO", { day: "numeric", month: "short" })}, minus {usd(c.spentSince)} consumați de aplicație de atunci
              </div>
            </div>
          ) : (
            <p className="mb-3 text-xs text-muted">Anthropic nu oferă soldul prin API. Copiază-l o dată din Console și aplicația îl ține la zi, scăzând ce consumă.</p>
          )}

          <div className="grid grid-cols-3 gap-2 text-center">
            <Spend label="Azi" value={c.today} />
            <Spend label="Luna asta" value={c.month} />
            <Spend label="Total" value={c.total} />
          </div>
          <div className="mt-2 text-[11px] text-muted">
            {c.requests} {c.requests === 1 ? "întrebare" : "întrebări"}
            {avg != null ? ` · în medie ${usd(avg)} pe întrebare` : ""}
          </div>

          <button onClick={setBalance} className="mt-3 w-full rounded-lg border border-line px-3 py-1.5 text-xs hover:border-accent/60">
            {c.balance ? "Actualizează soldul" : "Introdu soldul din Console"}
          </button>
          <p className="mt-2 text-[10px] leading-snug text-muted">
            Se numără doar ce consumă această aplicație. Dacă aceeași cheie API e folosită și în altă parte, soldul real e mai mic.
          </p>
        </>
      )}
    </section>
  );
}

function Spend({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-line bg-ink/40 px-2 py-1.5">
      <div className="text-sm font-semibold text-white">{usd(value)}</div>
      <div className="text-[10px] text-muted">{label}</div>
    </div>
  );
}
