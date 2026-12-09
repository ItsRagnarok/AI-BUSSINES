import { db } from "@/lib/supabase";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [messages, conversation] = await Promise.all([
    db().from("messages").select("id, role, content, metadata, created_at").eq("conversation_id", id).order("id", { ascending: true }),
    db().from("conversations").select("business_id").eq("id", id).maybeSingle(),
  ]);
  if (messages.error) return Response.json({ error: messages.error.message }, { status: 500 });
  return Response.json({ messages: messages.data, businessId: conversation.data?.business_id ?? null });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { error } = await db().from("conversations").delete().eq("id", id);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}
