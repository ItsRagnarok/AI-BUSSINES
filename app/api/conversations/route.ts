import { accessResponse, conversationFilter, getWorkspace, scopeFor } from "@/lib/workspace";
import { db } from "@/lib/supabase";

export const runtime = "nodejs";

// ?business=<id> → doar conversațiile acelei afaceri; fără parametru → toate
// (fără spațiile de test). Un cont de test vede doar conversațiile lui.
export async function GET(request: Request) {
  try {
    const ws = await getWorkspace();
    const scope = scopeFor(ws, new URL(request.url).searchParams.get("business"));
    let query = db().from("conversations").select("id, title, updated_at, business_id");
    const filter = conversationFilter(scope);
    if (filter) query = query.or(filter);
    const { data, error } = await query.order("updated_at", { ascending: false }).limit(100);
    if (error) return Response.json({ error: error.message }, { status: 500 });
    return Response.json({ conversations: data });
  } catch (err) {
    return accessResponse(err) ?? Response.json({ error: String(err) }, { status: 500 });
  }
}
