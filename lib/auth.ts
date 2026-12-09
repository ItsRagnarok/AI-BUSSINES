// Autentificare simplă pentru o aplicație personală: o parolă (APP_PASSWORD),
// sesiune într-un cookie HttpOnly semnat cu HMAC (SESSION_SECRET).
// Folosește Web Crypto, deci merge și în proxy și în route handlers.

export const SESSION_COOKIE = "advisor_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 de zile

const encoder = new TextEncoder();

async function hmac(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

function secret(): string | null {
  return process.env.SESSION_SECRET || null;
}

export function authEnabled(): boolean {
  return Boolean(process.env.APP_PASSWORD);
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Conturi de test: GUEST_ACCOUNTS="Georgi:parola1, Ana:parola2" (în Vercel).
// Fiecare cont are spațiul lui separat; nu vede datele proprietarului.
export interface GuestAccount {
  slug: string;
  name: string;
  password: string;
}

export const OWNER = "owner";

export function guestAccounts(): GuestAccount[] {
  const raw = process.env.GUEST_ACCOUNTS ?? "";
  const out: GuestAccount[] = [];
  for (const part of raw.split(",")) {
    const i = part.indexOf(":");
    if (i <= 0) continue;
    const name = part.slice(0, i).trim();
    const password = part.slice(i + 1).trim();
    const slug = name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 30);
    // Parole scurte sau identice cu a proprietarului nu sunt acceptate.
    if (!slug || slug === OWNER || password.length < 8 || password === process.env.APP_PASSWORD) continue;
    if (out.some((g) => g.slug === slug)) continue;
    out.push({ slug, name, password });
  }
  return out;
}

function passwordOf(user: string): string | null {
  if (user === OWNER) return process.env.APP_PASSWORD ?? null;
  return guestAccounts().find((g) => g.slug === user)?.password ?? null;
}

// Tokenul include utilizatorul și momentul expirării; schimbarea parolei
// contului îi invalidează sesiunile vechi. Tokenurile vechi (fără utilizator)
// rămân valabile pentru proprietar.
export async function createSessionToken(user: string = OWNER): Promise<string> {
  const s = secret();
  if (!s) throw new Error("Lipsește SESSION_SECRET.");
  const password = passwordOf(user);
  if (!password) throw new Error("Cont necunoscut.");
  const expires = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE;
  const sig = await hmac(s, `${expires}.${user}.${password}`);
  return `${expires}.${user}.${sig}`;
}

// Întoarce utilizatorul sesiunii („owner” sau slug-ul contului de test) sau null.
export async function verifySessionToken(token: string | undefined): Promise<string | null> {
  const s = secret();
  if (!token || !s) return null;
  const parts = token.split(".");
  const [expiresStr] = parts;
  const expires = Number(expiresStr);
  if (!Number.isFinite(expires) || expires < Date.now() / 1000) return null;
  if (parts.length === 2) {
    const expected = await hmac(s, `${expires}.${process.env.APP_PASSWORD}`);
    return timingSafeEqual(parts[1], expected) ? OWNER : null;
  }
  if (parts.length !== 3) return null;
  const [, user, sig] = parts;
  const password = passwordOf(user);
  if (!password) return null;
  const expected = await hmac(s, `${expires}.${user}.${password}`);
  return timingSafeEqual(sig, expected) ? user : null;
}

// Întoarce contul căruia îi aparține parola, sau null.
export async function checkPassword(password: string): Promise<string | null> {
  const s = secret() ?? "";
  const given = await hmac(s, password);
  // Compară hash-urile, ca durata să nu depindă de lungimea parolei.
  const candidates: [string, string][] = [];
  if (process.env.APP_PASSWORD) candidates.push([OWNER, process.env.APP_PASSWORD]);
  for (const g of guestAccounts()) candidates.push([g.slug, g.password]);
  let found: string | null = null;
  for (const [user, expected] of candidates) {
    if (timingSafeEqual(given, await hmac(s, expected)) && !found) found = user;
  }
  return found;
}

// Ce poate face un cont de test: chat, conversațiile și memoria lui, biblioteca
// (doar citire). Nu poate sincroniza biblioteca, încărca sau șterge documente,
// sau adăuga/modifica afaceri.
export function guestMayCall(method: string, pathname: string): boolean {
  if (pathname.startsWith("/api/admin")) return false;
  if (pathname.startsWith("/api/documents")) return method === "GET";
  if (pathname.startsWith("/api/businesses")) return method === "GET";
  return true;
}
