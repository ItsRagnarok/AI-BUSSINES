"use client";

import { createContext, useContext } from "react";
import type { Identity } from "@/lib/identity";

const IdentityContext = createContext<Identity>({ appName: "ElectroMind", userName: "" });

export function IdentityProvider({ value, children }: { value: Identity; children: React.ReactNode }) {
  return <IdentityContext.Provider value={value}>{children}</IdentityContext.Provider>;
}

export function useIdentity(): Identity {
  return useContext(IdentityContext);
}

export function initialsOf(name: string): string {
  return (name || "Tu")
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
