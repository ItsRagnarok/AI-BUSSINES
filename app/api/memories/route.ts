import { MEMORY_KINDS } from "@/lib/types";
import { isUuid } from "@/lib/businesses";
import { db } from "@/lib/supabase";
import { accessResponse, getWorkspace, memoryFilter, scopeFor, type Workspace } from "@/lib/workspace";

export const runtime = "nodejs";

const FIELDS = "id, kind, title, content, status, due_date, pinned, source, business_id, created_at";

// ?business=<id> → memoriile generale plus cele ale afacerii; fără parametru → toate
// (fără spațiile de test). Un cont de test vede și scrie doar în spațiul lui.
export async function GET(request: Request) {
  try {
    const ws = await getWorkspace();
    const scope = scopeFor(ws, new URL(request.url).searchParams.get("business"));
    let query = db().from("memories").select(FIELDS);
    const filter = memoryFilter(scope);
    if (filter) query = query.or(filter);
    const { data, error } = await query.order("created_at", { ascending: false }).limit(500);
    if (error) return Response.json({ error: error.message }, { status: 500 });
    return Response.json({ memories: data });
  } catch (err) {
    return accessResponse(err) ?? Response.json({ error: String(err) }, { status: 500 });
  }
}

// Un cont de test: memoria merge mereu în spațiul lui și poate atinge doar memoriile de acolo.
function forceGuest(ws: Workspace, row: Record<string, unknown>) {
  if (ws.guest) row.business_id = ws.home!.id;
  return row;
}

async function guestOwns(ws: Workspace, id: string): Promise<boolean> {
  if (!ws.guest) return true;
  const { data } = await db().from("memories").select("business_id").eq("id", id).maybeSingle();
  return Boolean(data && data.business_id === ws.home!.id);
}

interface MemoryBody {
  id?: string;
  kind?: string;
  title?: string;
  content?: string;
  status?: string;
  due_date?: string | null;
  pinned?: boolean;
  business_id?: string | null;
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
  if (body.business_id !== undefined) {
    if (body.business_id !== null && !isUuid(body.business_id)) throw new Error("Afacere invalidă");
    row.business_id = body.business_id;
  }
  return row;
}

export async function POST(request: Request) {
  try {
    const ws = await getWorkspace();
    const body = (await request.json()) as MemoryBody;
    const row = forceGuest(ws, clean(body));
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
    const ws = await getWorkspace();
    const body = (await request.json()) as MemoryBody;
    if (!body.id) return Response.json({ error: "Lipsește id" }, { status: 400 });
    if (!(await guestOwns(ws, body.id))) return Response.json({ error: "Memoria nu există" }, { status: 404 });
    const row = clean(body);
    if (ws.guest) delete row.business_id;
    const { data, error } = await db().from("memories").update(row).eq("id", body.id).select(FIELDS).single();
    if (error) throw error;
    return Response.json({ memory: data });
  } catch (err) {
    return Response.json({ error: describe(err) }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Lipsește id" }, { status: 400 });
  try {
    if (!(await guestOwns(await getWorkspace(), id))) return Response.json({ error: "Memoria nu există" }, { status: 404 });
  } catch (err) {
    return accessResponse(err) ?? Response.json({ error: String(err) }, { status: 500 });
  }
  const { error } = await db().from("memories").delete().eq("id", id);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}

// Erorile Supabase sunt obiecte simple, nu Error: extragem mesajul.
function describe(err: unknown): string {
  if (accessResponse(err)) return (err as Error).message;
  const e = err as { code?: string; message?: string } | null;
  if (e?.code === "23505") return "Există deja o memorie de acest tip cu același titlu. Editeaz-o pe cea existentă.";
  if (e?.message) return e.message;
  return String(err);
}
