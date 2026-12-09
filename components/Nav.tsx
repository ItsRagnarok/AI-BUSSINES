"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconBook, IconBrain, IconChat, IconLogout } from "./Icons";
import { Logo } from "./Logo";
import { initialsOf, useIdentity } from "./IdentityProvider";

const LINKS = [
  { href: "/", label: "Chat", Icon: IconChat },
  { href: "/biblioteca", label: "Bibliotecă", Icon: IconBook },
  { href: "/memorie", label: "Memorie", Icon: IconBrain },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1">
      {LINKS.map(({ href, label, Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`fx flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
              active ? "border border-accent/50 bg-accent/20 text-white shadow-[0_0_24px_-8px_rgba(111,92,255,0.8)]" : "border border-transparent text-muted hover:bg-panel-2 hover:text-white"
            }`}
          >
            <Icon />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  const { appName } = useIdentity();
  return (
    <div className={`flex items-center gap-3 ${compact ? "" : "px-1 py-1"}`}>
      <Logo size={compact ? 28 : 38} />
      <div>
        <div className={`${compact ? "text-sm" : "text-base"} font-bold leading-tight tracking-tight`}>{appName}</div>
        <div className="text-[11px] leading-tight text-muted">AI Business Advisor</div>
      </div>
    </div>
  );
}

export function UserCard() {
  const { userName } = useIdentity();
  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/login";
  }
  const initials = initialsOf(userName);
  return (
    <div className="card flex items-center gap-3 p-2.5">
      <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-accent to-glow text-xs font-bold">{initials}</div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium">{userName || "Contul tău"}</div>
        <div className="flex items-center gap-1.5 text-[11px] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Personal
        </div>
      </div>
      <button onClick={logout} className="rounded-lg p-1.5 text-muted hover:bg-panel-2 hover:text-white" title="Ieșire" aria-label="Ieșire">
        <IconLogout />
      </button>
    </div>
  );
}
