import { isUuid } from "@/lib/businesses";
import { db } from "@/lib/supabase";

export const runtime = "nodejs";

// ?business=<id> → doar conversațiile acelei afaceri; fără parametru → toate.
export async function GET(request: Request) {
  const business = new URL(request.url).searchParams.get("business");
  let query = db().from("conversations").select("id, title, updated_at, business_id");
  if (isUuid(business)) query = query.eq("business_id", business);
  const { data, error } = await query.order("updated_at", { ascending: false }).limit(100);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ conversations: data });
}
