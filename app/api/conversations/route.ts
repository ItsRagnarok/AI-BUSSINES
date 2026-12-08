import { db } from "@/lib/supabase";

export const runtime = "nodejs";

export async function GET() {
  const { data, error } = await db()
    .from("conversations")
    .select("id, title, updated_at")
    .order("updated_at", { ascending: false })
    .limit(100);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ conversations: data });
}
