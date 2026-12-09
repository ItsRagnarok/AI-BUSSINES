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
        className={`fixed inset-y-0 left-0 z-30 flex w-72 flex-col gap-5 border-r border-line bg-panel/95 p-4 transition-transform md:static md:w-64 md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <Brand />
        <BusinessSwitcher />
        <Nav />
        <div className="min-h-0 flex-1 overflow-y-auto" onClick={() => setOpen(false)}>
          {sidebar}
        </div>
        <UserCard />
      </aside>
      {open && <div className="fixed inset-0 z-20 bg-black/60 md:hidden" onClick={() => setOpen(false)} />}
      <main className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2 md:hidden">
          <button onClick={() => setOpen(true)} className="rounded-md px-2 py-1 text-lg" aria-label="Meniu">
            ☰
          </button>
          <Brand compact />
        </div>
        <div className="flex min-h-0 flex-1">
          <div className="flex min-w-0 flex-1 flex-col">{children}</div>
          {aside && <div className="hidden w-[330px] shrink-0 overflow-y-auto border-l border-line p-4 xl:block">{aside}</div>}
        </div>
      </main>
    </div>
  );
}
