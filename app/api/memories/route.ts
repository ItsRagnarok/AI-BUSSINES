import { MEMORY_KINDS } from "@/lib/types";
import { db } from "@/lib/supabase";

export const runtime = "nodejs";

const FIELDS = "id, kind, title, content, status, due_date, pinned, source, created_at";

export async function GET() {
  const { data, error } = await db().from("memories").select(FIELDS).order("created_at", { ascending: false }).limit(500);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ memories: data });
}

interface MemoryBody {
  id?: string;
  kind?: string;
  title?: string;
  content?: string;
  status?: string;
  due_date?: string | null;
  pinned?: boolean;
}

function clean(body: MemoryBody) {
  const row: Record<string, unknown> = {};
  if (body.kind !== undefined) {
    if (!(body.kind in MEMORY_KINDS)) throw new Error("Tip invalid");
    row.kind = body.kind;
  }
  if (body.title !== undefined) row.title = body.title.trim().slice(0, 200);
  if (body.content !== undefined) row.content = body.content.trim().slice(0, 10000);
  if (body.status !== undefined) {
    if (body.status !== "deschis" && body.status !== "inchis") throw new Error("Status invalid");
    row.status = body.status;
  }
  if (body.due_date !== undefined) row.due_date = body.due_date || null;
  if (body.pinned !== undefined) row.pinned = Boolean(body.pinned);
  return row;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as MemoryBody;
    const row = clean(body);
    if (!row.kind || !row.title || !row.content) return Response.json({ error: "Tip, titlu și conținut sunt obligatorii." }, { status: 400 });
    const { data, error } = await db().from("memories").insert(row).select(FIELDS).single();
    if (error) throw error;
    return Response.json({ memory: data });
  } catch (err) {
    return Response.json({ error: describe(err) }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as MemoryBody;
    if (!body.id) return Response.json({ error: "Lipsește id" }, { status: 400 });
    const { data, error } = await db().from("memories").update(clean(body)).eq("id", body.id).select(FIELDS).single();
    if (error) throw error;
    return Response.json({ memory: data });
  } catch (err) {
    return Response.json({ error: describe(err) }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Lipsește id" }, { status: 400 });
  const { error } = await db().from("memories").delete().eq("id", id);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}

// Erorile Supabase sunt obiecte simple, nu Error: extragem mesajul.
function describe(err: unknown): string {
  const e = err as { code?: string; message?: string } | null;
  if (e?.code === "23505") return "Există deja o memorie de acest tip cu același titlu. Editeaz-o pe cea existentă.";
  if (e?.message) return e.message;
  return String(err);
}
