"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconBook, IconBrain, IconChat, IconLogout } from "./Icons";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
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
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
              active ? "bg-panel-2 font-medium text-fg" : "text-muted hover:bg-panel-2 hover:text-fg"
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
    <div className={`flex items-center gap-2.5 ${compact ? "" : "px-2 py-1"}`}>
      <Logo size={compact ? 22 : 26} />
      <div>
        <div className="text-sm font-semibold leading-tight tracking-tight">{appName}</div>
        {!compact && <div className="text-[11px] leading-tight text-muted">Business Advisor</div>}
      </div>
    </div>
  );
}

export function UserCard() {
  const { userName, guest } = useIdentity();
  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/login";
  }
  const initials = initialsOf(userName);
  return (
    <div className="flex items-center gap-3 border-t border-line px-1 pt-4">
      <div className="grid h-8 w-8 place-items-center rounded-full bg-accent text-[11px] font-semibold text-accent-fg">{initials}</div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium">{userName || "Contul tău"}</div>
        <div className="text-[11px] text-muted">{guest ? "Cont de test" : "Personal"}</div>
      </div>
      <ThemeToggle />
      <button onClick={logout} className="rounded-lg p-1.5 text-muted hover:bg-panel-2 hover:text-fg" title="Ieșire" aria-label="Ieșire">
        <IconLogout />
      </button>
    </div>
  );
}
