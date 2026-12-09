import type { Metadata, Viewport } from "next";
import "./globals.css";
import { getIdentity, type Identity } from "@/lib/identity";
import { OWNER, guestAccounts } from "@/lib/auth";
import { currentUser } from "@/lib/workspace";
import { IdentityProvider } from "@/components/IdentityProvider";
import { BusinessProvider } from "@/components/BusinessProvider";
import { CursorFx } from "@/components/CursorFx";

// Identitatea (nume aplicație / utilizator) vine din variabilele de mediu la
// runtime, deci layout-ul nu se prerandează la build.
export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return {
    title: getIdentity().appName,
    description: "Consultantul tău personal de business: vânzări, marketing, strategie, e-commerce, finanțe, negociere.",
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b0f17" };

// Contul de test își vede numele lui, nu pe al proprietarului.
async function identity(): Promise<Identity> {
  const base = getIdentity();
  const user = await currentUser().catch(() => null);
  if (!user || user === OWNER) return base;
  const guest = guestAccounts().find((g) => g.slug === user);
  return guest ? { ...base, userName: guest.name, guest: true } : base;
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const id = await identity();
  return (
    <html lang="ro">
      <body className="font-sans antialiased">
        <IdentityProvider value={id}>
          <BusinessProvider>{children}</BusinessProvider>
        </IdentityProvider>
        <CursorFx />
      </body>
    </html>
  );
}
