// Cine face cererea și ce date are voie să vadă.
// Proprietarul vede tot, mai puțin spațiile de test în vederile „Tot”.
// Un cont de test (GUEST_ACCOUNTS) vede doar spațiul lui: o „afacere” de tip
// „test”, creată la prima folosire. Rutele API cer accesul prin aceste funcții.

import { cookies } from "next/headers";
import { OWNER, SESSION_COOKIE, authEnabled, guestAccounts, verifySessionToken } from "./auth";
import { isUuid } from "./businesses";
import { db } from "./supabase";
import type { Business } from "./types";

const FIELDS = "id, slug, name, url, role, kind";

export interface Workspace {
  guest: boolean;
  user: string;
  name: string;
  // Spațiul contului de test (null pentru proprietar).
  home: Business | null;
  // Spațiile de test, ascunse din vederile „Tot” ale proprietarului.
  testIds: string[];
}

// Ce memorii și conversații intră într-o cerere.
export interface Scope {
  businessId: string | null;
  // strict: doar afacerea dată, fără memoriile generale (spațiile de test).
  strict: boolean;
  exclude: string[];
}

export class AccessError extends Error {
  constructor(
    message: string,
    readonly status = 403,
  ) {
    super(message);
  }
}

export async function currentUser(): Promise<string | null> {
  if (!authEnabled()) return OWNER;
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

export async function getWorkspace(): Promise<Workspace> {
  const user = await currentUser();
  if (!user) throw new AccessError("Neautentificat", 401);
  const { data, error } = await db().from("businesses").select(FIELDS).eq("kind", "test");
  if (error) throw new Error(error.message);
  const tests = (data ?? []) as Business[];
  const testIds = tests.map((b) => b.id);
  if (user === OWNER) return { guest: false, user, name: "", home: null, testIds };

  const account = guestAccounts().find((g) => g.slug === user);
  if (!account) throw new AccessError("Cont necunoscut", 401);
  const slug = `test-${account.slug}`;
  let home = tests.find((b) => b.slug === slug) ?? null;
  if (!home) {
    const { data: created, error: insErr } = await db()
      .from("businesses")
      .upsert(
        {
          slug,
          name: `Test: ${account.name}`,
          kind: "test",
          role: `Cont de test al lui ${account.name}. Întrebările sunt despre afacerile pe care le descrie ${account.name}, nu despre proprietarul aplicației.`,
        },
        { onConflict: "slug" },
      )
      .select(FIELDS)
      .single();
    if (insErr) throw new Error(insErr.message);
    home = created as Business;
    testIds.push(home.id);
  }
  return { guest: true, user, name: account.name, home, testIds };
}

// Afacerea cerută din pagină, ajustată la ce are voie contul.
export function scopeFor(ws: Workspace, requested: string | null | undefined): Scope {
  if (ws.guest) return { businessId: ws.home!.id, strict: true, exclude: [] };
  if (isUuid(requested)) {
    if (ws.testIds.includes(requested)) return { businessId: requested, strict: true, exclude: [] };
    return { businessId: requested, strict: false, exclude: ws.testIds };
  }
  return { businessId: null, strict: false, exclude: ws.testIds };
}

// Filtru PostgREST: memoriile vizibile (generale + ale afacerii), fără spațiile de test.
export function memoryFilter(scope: Scope): string | null {
  if (scope.strict) return `business_id.eq.${scope.businessId}`;
  if (scope.businessId) return `business_id.is.null,business_id.eq.${scope.businessId}`;
  if (scope.exclude.length) return `business_id.is.null,business_id.not.in.(${scope.exclude.join(",")})`;
  return null;
}

// Filtru PostgREST: conversațiile unei afaceri (sau toate, fără spațiile de test).
export function conversationFilter(scope: Scope): string | null {
  if (scope.businessId) return `business_id.eq.${scope.businessId}`;
  if (scope.exclude.length) return `business_id.is.null,business_id.not.in.(${scope.exclude.join(",")})`;
  return null;
}

// Poate contul să citească sau să scrie în această conversație?
export async function canAccessConversation(ws: Workspace, conversationId: string): Promise<boolean> {
  if (!ws.guest) return true;
  const { data } = await db().from("conversations").select("business_id").eq("id", conversationId).maybeSingle();
  return Boolean(data && data.business_id === ws.home!.id);
}

// Cât a cheltuit un cont de test și limita lui (GUEST_BUDGET_USD, implicit 10 $).
export async function guestSpend(ws: Workspace): Promise<{ spent: number; budget: number }> {
  const budget = Number(process.env.GUEST_BUDGET_USD ?? 10) || 10;
  if (!ws.home) return { spent: 0, budget };
  const { data, error } = await db().from("usage_events").select("cost_usd").eq("meta->>business", ws.home.slug).limit(10000);
  if (error) throw new Error(error.message);
  const spent = (data ?? []).reduce((sum, r) => sum + Number(r.cost_usd ?? 0), 0);
  return { spent, budget };
}

export function accessResponse(err: unknown): Response | null {
  if (err instanceof AccessError) return Response.json({ error: err.message }, { status: err.status });
  return null;
}
