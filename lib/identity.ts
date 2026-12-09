// Identitatea aplicației, citită la RUNTIME (nu la build).
// process.env.NEXT_PUBLIC_* scris literal e înlocuit de Next la build; accesul
// dinamic process.env[name] nu e, deci o schimbare în Vercel se aplică imediat.

function env(...names: string[]): string {
  for (const n of names) {
    const v = process.env[n]?.trim();
    if (v) return v;
  }
  return "";
}

export interface Identity {
  appName: string;
  userName: string;
  // Cont de test (GUEST_ACCOUNTS): vede doar spațiul lui.
  guest?: boolean;
}

export function getIdentity(): Identity {
  return {
    appName: env("APP_NAME", "NEXT_PUBLIC_APP_NAME") || "ElectroMind",
    userName: env("USER_NAME", "NEXT_PUBLIC_USER_NAME"),
  };
}
