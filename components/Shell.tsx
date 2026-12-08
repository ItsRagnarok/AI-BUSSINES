"use client";

import { useState } from "react";
import { Brand, Nav } from "./Nav";

// Layout comun: bară laterală (desktop) / meniu (mobil) + conținut.
export function Shell({ sidebar, children }: { sidebar?: React.ReactNode; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex h-dvh overflow-hidden">
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-72 flex-col gap-4 border-r border-line bg-panel p-3 transition-transform md:static md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <Brand />
        <Nav />
        {sidebar && <div className="min-h-0 flex-1 overflow-y-auto border-t border-line pt-3" onClick={() => setOpen(false)}>{sidebar}</div>}
      </aside>
      {open && <div className="fixed inset-0 z-20 bg-black/50 md:hidden" onClick={() => setOpen(false)} />}
      <main className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2 md:hidden">
          <button onClick={() => setOpen(true)} className="rounded-md px-2 py-1 text-lg" aria-label="Meniu">☰</button>
          <Brand />
        </div>
        {children}
      </main>
    </div>
  );
}
