import { STALE_AFTER_MS } from "@/lib/live";
import { db } from "@/lib/supabase";
import { accessResponse, canAccessConversation, getWorkspace } from "@/lib/workspace";

export const runtime = "nodejs";

// Oprește un răspuns în lucru. Serverul care îl scrie poate fi altă instanță
// decât cea care primește cererea, deci semnalul trece prin baza de date:
// la următoarea salvare (cel mult ~2 secunde) lucrul se oprește.
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { messageId?: unknown } | null;
  const id = Number(body?.messageId);
  if (!Number.isInteger(id) || id <= 0) return Response.json({ error: "messageId lipsă" }, { status: 400 });

  const supabase = db();
  const { data, error } = await supabase.from("messages").select("metadata, conversation_id").eq("id", id).eq("role", "assistant").maybeSingle();
  if (error) return Response.json({ error: error.message }, { status: 500 });
  if (!data) return Response.json({ error: "Mesajul nu există" }, { status: 404 });
  try {
    if (!(await canAccessConversation(await getWorkspace(), data.conversation_id as string))) return Response.json({ error: "Mesajul nu există" }, { status: 404 });
  } catch (err) {
    return accessResponse(err) ?? Response.json({ error: String(err) }, { status: 500 });
  }
  const metadata = (data.metadata ?? {}) as Record<string, unknown>;
  if (metadata.status !== "running") return Response.json({ ok: true, status: metadata.status ?? null });

  // Rămas „în lucru” după ce platforma a oprit funcția: nu mai scrie nimeni în el.
  const startedAt = typeof metadata.started_at === "string" ? Date.parse(metadata.started_at) : NaN;
  if (!Number.isFinite(startedAt) || Date.now() - startedAt > STALE_AFTER_MS) {
    const { error: staleErr } = await supabase.from("messages").update({ metadata: { ...metadata, status: "stopped" } }).eq("id", id);
    if (staleErr) return Response.json({ error: staleErr.message }, { status: 500 });
    return Response.json({ ok: true, status: "stopped" });
  }

  const { error: updErr } = await supabase
    .from("messages")
    .update({ metadata: { ...metadata, cancel: true } })
    .eq("id", id)
    .eq("metadata->>status", "running");
  if (updErr) return Response.json({ error: updErr.message }, { status: 500 });
  return Response.json({ ok: true, status: "running" });
}
