import { db } from "@/lib/supabase";
import { accessResponse, getWorkspace, guestSpend } from "@/lib/workspace";

export const runtime = "nodejs";

// Cât s-a cheltuit pe Claude API din această aplicație și cât ar mai rămâne.
// API-ul Anthropic nu expune soldul de credite, așa că soldul se introduce
// manual (din Console → Billing) și din el se scade costul măsurat de atunci.

const KEY = "credit_balance";

interface Balance {
  amount_usd: number;
  set_at: string;
}

export async function GET() {
  // Un cont de test vede doar cât a consumat el din limita lui.
  try {
    const ws = await getWorkspace();
    if (ws.guest) return Response.json({ guest: true, ...(await guestSpend(ws)) });
  } catch (err) {
    return accessResponse(err) ?? Response.json({ error: String(err) }, { status: 500 });
  }
  const supabase = db();
  const { data: setting, error: setErr } = await supabase.from("app_settings").select("value").eq("key", KEY).maybeSingle();
  if (setErr) return Response.json({ error: setErr.message }, { status: 500 });
  const balance = (setting?.value as Balance | undefined) ?? null;

  const { data, error } = await supabase.rpc("credit_spend", { p_since: balance?.set_at ?? null });
  if (error) return Response.json({ error: error.message }, { status: 500 });
  const row = (Array.isArray(data) ? data[0] : data) as Record<string, string | number> | undefined;
  const num = (v: unknown) => Number(v ?? 0) || 0;
  const spentSince = num(row?.since_balance);

  return Response.json({
    today: num(row?.today),
    month: num(row?.month),
    total: num(row?.total),
    requests: num(row?.requests),
    balance,
    spentSince,
    remaining: balance ? Math.max(0, balance.amount_usd - spentSince) : null,
  });
}

// { amount: number } setează soldul de acum; { amount: null } îl șterge.
export async function POST(request: Request) {
  try {
    if ((await getWorkspace()).guest) return Response.json({ error: "Doar proprietarul setează soldul." }, { status: 403 });
  } catch (err) {
    return accessResponse(err) ?? Response.json({ error: String(err) }, { status: 500 });
  }
  const body = (await request.json().catch(() => null)) as { amount?: unknown } | null;
  const supabase = db();
  if (body?.amount === null) {
    const { error } = await supabase.from("app_settings").delete().eq("key", KEY);
    if (error) return Response.json({ error: error.message }, { status: 500 });
    return Response.json({ ok: true });
  }
  const amount = Number(body?.amount);
  if (!Number.isFinite(amount) || amount < 0 || amount > 1_000_000) {
    return Response.json({ error: "Suma trebuie să fie un număr în dolari, de exemplu 25.40" }, { status: 400 });
  }
  const value: Balance = { amount_usd: Math.round(amount * 100) / 100, set_at: new Date().toISOString() };
  const { error } = await supabase.from("app_settings").upsert({ key: KEY, value, updated_at: value.set_at });
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ ok: true, balance: value });
}
