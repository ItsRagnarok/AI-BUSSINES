"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Business } from "@/lib/types";

// Afacerea aleasă în aplicație: separă conversațiile, memoria și acțiunile.
// null = „Toate afacerile” (vedere generală).

interface BusinessState {
  businesses: Business[];
  current: Business | null;
  select: (id: string | null) => void;
  add: (name: string, url: string, kind: Business["kind"]) => Promise<string | null>;
}

const Ctx = createContext<BusinessState>({ businesses: [], current: null, select: () => {}, add: async () => null });
const KEY = "em.business";

export function BusinessProvider({ children }: { children: React.ReactNode }) {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [currentId, setCurrentId] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/businesses").catch(() => null);
    if (res?.ok) setBusinesses((await res.json()).businesses ?? []);
  }, []);

  useEffect(() => {
    setCurrentId(localStorage.getItem(KEY) || null);
    load();
  }, [load]);

  const select = useCallback((id: string | null) => {
    setCurrentId(id);
    if (id) localStorage.setItem(KEY, id);
    else localStorage.removeItem(KEY);
  }, []);

  const add = useCallback(
    async (name: string, url: string, kind: Business["kind"]) => {
      const res = await fetch("/api/businesses", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, url, kind }) });
      const json = await res.json();
      if (!res.ok) return json.error ?? "Eroare";
      await load();
      select(json.business.id);
      return null;
    },
    [load, select],
  );

  // O afacere ștearsă între timp nu mai e validă.
  const current = businesses.find((b) => b.id === currentId) ?? null;
  return <Ctx.Provider value={{ businesses, current, select, add }}>{children}</Ctx.Provider>;
}

export function useBusiness() {
  return useContext(Ctx);
}

export function BusinessSwitcher() {
  const { businesses, current, select, add } = useBusiness();
  const own = businesses.filter((b) => b.kind !== "client");
  const clients = businesses.filter((b) => b.kind === "client");
  const option = (b: Business) => (
    <option key={b.id} value={b.id}>
      {b.name}
      {b.url ? ` · ${b.url}` : ""}
    </option>
  );
  async function onChange(value: string) {
    if (value !== "__new") return select(value || null);
    const name = window.prompt("Numele clientului sau al proiectului:")?.trim();
    if (!name) return;
    const url = window.prompt("Site-ul (opțional):")?.trim() ?? "";
    const own = window.confirm(`„${name}” e proiectul tău?\n\nOK = proiect propriu · Cancel = client (lucrezi pentru el)`);
    const err = await add(name, url, own ? "proprie" : "client");
    if (err) window.alert(err);
  }
  return (
    <label className="block">
      <span className="mb-1 block px-1 text-[11px] uppercase tracking-wider text-muted">Lucrăm pe</span>
      <select
        value={current?.id ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="fx w-full rounded-xl border border-line bg-panel-2 px-3 py-2 text-sm text-white outline-none focus:border-accent/60"
        title="Conversațiile, memoria și acțiunile se separă pe proiect sau client. Ce e despre tine în general apare peste tot."
      >
        <option value="">🌐 Tot (general)</option>
        {own.length > 0 && <optgroup label="Proiectele mele">{own.map(option)}</optgroup>}
        {clients.length > 0 && <optgroup label="Clienți">{clients.map(option)}</optgroup>}
        <option value="__new">+ Adaugă client sau proiect…</option>
      </select>
    </label>
  );
}
