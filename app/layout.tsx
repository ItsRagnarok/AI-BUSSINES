import type { Metadata, Viewport } from "next";
import "./globals.css";
import { getIdentity } from "@/lib/identity";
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body className="font-sans antialiased">
        <IdentityProvider value={getIdentity()}>
          <BusinessProvider>{children}</BusinessProvider>
        </IdentityProvider>
        <CursorFx />
      </body>
    </html>
  );
}
