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

// Tokenul include momentul expirării; schimbarea parolei invalidează sesiunile vechi.
export async function createSessionToken(): Promise<string> {
  const s = secret();
  if (!s) throw new Error("Lipsește SESSION_SECRET.");
  const expires = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE;
  const sig = await hmac(s, `${expires}.${process.env.APP_PASSWORD}`);
  return `${expires}.${sig}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  const s = secret();
  if (!token || !s) return false;
  const [expiresStr, sig] = token.split(".");
  const expires = Number(expiresStr);
  if (!sig || !Number.isFinite(expires) || expires < Date.now() / 1000) return false;
  const expected = await hmac(s, `${expires}.${process.env.APP_PASSWORD}`);
  return timingSafeEqual(sig, expected);
}

export async function checkPassword(password: string): Promise<boolean> {
  const expected = process.env.APP_PASSWORD;
  if (!expected) return false;
  // Compară hash-urile, ca durata să nu depindă de lungimea parolei.
  const s = secret() ?? "";
  return timingSafeEqual(await hmac(s, password), await hmac(s, expected));
}
