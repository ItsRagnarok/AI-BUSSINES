import { isUuid, listBusinesses, slugify } from "@/lib/businesses";
import { db } from "@/lib/supabase";

export const runtime = "nodejs";

export async function GET() {
  try {
    return Response.json({ businesses: await listBusinesses() });
  } catch (err) {
    return Response.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}

interface BusinessBody {
  id?: string;
  name?: string;
  url?: string | null;
  role?: string | null;
  kind?: string;
}

function clean(body: BusinessBody) {
  const row: Record<string, unknown> = {};
  if (body.name !== undefined) row.name = body.name.trim().slice(0, 80);
  if (body.url !== undefined) row.url = body.url?.trim().replace(/^https?:\/\//, "").replace(/\/$/, "").slice(0, 200) || null;
  if (body.role !== undefined) row.role = body.role?.trim().slice(0, 500) || null;
  if (body.kind !== undefined) row.kind = body.kind === "client" ? "client" : "proprie";
  return row;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as BusinessBody;
  const row = clean(body);
  if (!row.name) return Response.json({ error: "Numele e obligatoriu." }, { status: 400 });
  const slug = slugify(String(row.name));
  if (!slug) return Response.json({ error: "Nume invalid." }, { status: 400 });
  const { data, error } = await db().from("businesses").insert({ ...row, slug }).select("id, slug, name, url, role, kind").single();
  if (error) {
    const msg = error.code === "23505" ? "Există deja o afacere cu acest nume." : error.message;
    return Response.json({ error: msg }, { status: 400 });
  }
  return Response.json({ business: data });
}

export async function PATCH(request: Request) {
  const body = (await request.json().catch(() => ({}))) as BusinessBody;
  if (!isUuid(body.id)) return Response.json({ error: "Lipsește id" }, { status: 400 });
  const { data, error } = await db().from("businesses").update(clean(body)).eq("id", body.id).select("id, slug, name, url, role, kind").single();
  if (error) return Response.json({ error: error.message }, { status: 400 });
  return Response.json({ business: data });
}
