"use client";

import { useState } from "react";
import { Brand, Nav, UserCard } from "./Nav";
import { BusinessSwitcher } from "./BusinessProvider";

// Layout comun: bară laterală (desktop) / meniu (mobil) + conținut + panou dreapta opțional.
export function Shell({
  sidebar,
  aside,
  children,
}: {
  sidebar?: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex h-dvh overflow-hidden">
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-72 flex-col gap-6 border-r border-line bg-panel px-3 py-5 transition-transform md:static md:w-64 md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <Brand />
        <BusinessSwitcher />
        <Nav />
        <div className="min-h-0 flex-1 overflow-y-auto" onClick={() => setOpen(false)}>
          {sidebar}
        </div>
        <UserCard />
      </aside>
      {open && <div className="fixed inset-0 z-20 bg-black/40 md:hidden" onClick={() => setOpen(false)} />}
      <main className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2 md:hidden">
          <button onClick={() => setOpen(true)} className="rounded-md p-1.5 text-muted hover:text-fg" aria-label="Meniu">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
          <Brand compact />
        </div>
        <div className="flex min-h-0 flex-1">
          <div className="flex min-w-0 flex-1 flex-col">{children}</div>
          {aside && <div className="hidden w-[320px] shrink-0 overflow-y-auto border-l border-line px-5 py-6 xl:block">{aside}</div>}
        </div>
      </main>
    </div>
  );
}
