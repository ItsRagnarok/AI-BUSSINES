import { ingestDocument } from "@/lib/ingest";
import { isSpecialistId } from "@/lib/specialists";
import { db } from "@/lib/supabase";

export const runtime = "nodejs";
export const maxDuration = 300;

export async function GET() {
  const { data, error } = await db()
    .from("documents")
    .select("id, title, source, specialist, tags, char_count, chunk_count, category, layer, created_at, updated_at")
    .order("updated_at", { ascending: false });
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ documents: data });
}

// Primește text deja extras (PDF-urile sunt citite în browser, ca să nu
// depășim limita de 4,5 MB a funcțiilor Vercel).
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    title?: string;
    specialist?: string;
    text?: string;
    filename?: string;
  } | null;
  const title = body?.title?.trim();
  const text = body?.text?.trim();
  if (!title || !text) return Response.json({ error: "Titlul și textul sunt obligatorii." }, { status: 400 });
  if (text.length < 200) return Response.json({ error: "Textul e prea scurt (sub 200 de caractere). PDF-ul e poate scanat (imagine)?" }, { status: 400 });
  const specialist = body?.specialist && (isSpecialistId(body.specialist) || body.specialist === "general") ? body.specialist : "general";
  try {
    const result = await ingestDocument({
      title,
      source: `upload:${body?.filename || title}`,
      specialist,
      body: text,
      layer: "upload",
    });
    return Response.json(result);
  } catch (err) {
    return Response.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Lipsește id" }, { status: 400 });
  const { error } = await db().from("documents").delete().eq("id", id);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}
