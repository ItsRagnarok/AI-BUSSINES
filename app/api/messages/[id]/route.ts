import { db } from "@/lib/supabase";
import { accessResponse, canAccessConversation, getWorkspace } from "@/lib/workspace";

export const runtime = "nodejs";

// Nota dată unui răspuns: 👍 (1), 👎 (-1) sau ștearsă (null), cu un comentariu
// opțional. Se salvează în metadata mesajului, ca evaluarea calității să
// pornească de la notele reale.
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) return Response.json({ error: "id invalid" }, { status: 400 });
  const body = (await request.json().catch(() => null)) as { rating?: unknown; comment?: unknown } | null;
  const rating = body?.rating === 1 || body?.rating === -1 ? body.rating : null;
  const comment = typeof body?.comment === "string" ? body.comment.trim().slice(0, 2000) : "";

  const supabase = db();
  const { data, error } = await supabase.from("messages").select("metadata, conversation_id, role").eq("id", id).maybeSingle();
  if (error) return Response.json({ error: error.message }, { status: 500 });
  if (!data || data.role !== "assistant") return Response.json({ error: "Mesajul nu există" }, { status: 404 });

  let by: string;
  try {
    const ws = await getWorkspace();
    if (!(await canAccessConversation(ws, data.conversation_id as string))) return Response.json({ error: "Mesajul nu există" }, { status: 404 });
    by = ws.guest ? ws.name : "proprietar";
  } catch (err) {
    return accessResponse(err) ?? Response.json({ error: String(err) }, { status: 500 });
  }

  const metadata = { ...((data.metadata ?? {}) as Record<string, unknown>) };
  if (rating === null && !comment) delete metadata.feedback;
  else metadata.feedback = { rating, comment: comment || undefined, by, at: new Date().toISOString() };
  const { error: updErr } = await supabase.from("messages").update({ metadata }).eq("id", id);
  if (updErr) return Response.json({ error: updErr.message }, { status: 500 });
  return Response.json({ ok: true, feedback: metadata.feedback ?? null });
}
