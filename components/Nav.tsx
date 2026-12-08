"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Chat", icon: "💬" },
  { href: "/biblioteca", label: "Bibliotecă", icon: "📚" },
  { href: "/memorie", label: "Memorie", icon: "🧭" },
];

export function Nav() {
  const pathname = usePathname();
  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/login";
  }
  return (
    <nav className="flex flex-col gap-1">
      {LINKS.map((l) => {
        const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${active ? "bg-panel-2 text-white" : "text-muted hover:bg-panel-2/60 hover:text-white"}`}
          >
            <span>{l.icon}</span>
            {l.label}
          </Link>
        );
      })}
      <button onClick={logout} className="mt-1 rounded-lg px-3 py-2 text-left text-xs text-muted hover:text-white">
        Ieșire
      </button>
    </nav>
  );
}

export function Brand() {
  const name = process.env.NEXT_PUBLIC_APP_NAME || "Business Advisor";
  return (
    <div className="flex items-center gap-2 px-1">
      <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-sm font-bold text-ink">◆</div>
      <div>
        <div className="text-sm font-semibold leading-tight">{name}</div>
        <div className="text-[11px] leading-tight text-muted">board-ul tău de consultanți</div>
      </div>
    </div>
  );
}
