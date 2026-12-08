"use client";

import { useState } from "react";
import { Brand } from "@/components/Nav";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setBusy(false);
    if (res.ok) window.location.href = "/";
    else setError("Parolă greșită.");
  }

  return (
    <div className="grid min-h-dvh place-items-center px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-line bg-panel p-6">
        <Brand />
        <input
          type="password"
          autoFocus
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Parolă"
          className="mt-6 w-full rounded-lg border border-line bg-ink px-3 py-2 text-sm outline-none focus:border-accent-2"
        />
        <button disabled={busy || !password} className="mt-3 w-full rounded-lg bg-accent py-2 text-sm font-semibold text-ink disabled:opacity-40">
          {busy ? "Se verifică…" : "Intră"}
        </button>
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
      </form>
    </div>
  );
}
