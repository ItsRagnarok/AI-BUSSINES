// Salvarea în memoria de business fără duplicate.
//
// 1. Caută o memorie de același tip cu titlu identic după normalizare
//    (fără diacritice, punctuație, majuscule) sau foarte asemănător
//    (≥ 75% cuvinte comune). Dacă există, o ACTUALIZEAZĂ în loc să creeze alta.
// 2. În baza de date, indexul unic (kind, title_key, afacere) din migrările 0003/0004 oprește
//    și cazul în care două salvări simultane trec amândouă de pasul 1.

import { db } from "./supabase";

export type MemoryKind = "profil" | "decizie" | "experiment" | "lectie" | "obiectiv" | "fapt";

export interface MemoryWrite {
  kind: MemoryKind;
  title: string;
  content: string;
  open: boolean;
  dueDate: string | null;
  businessId?: string | null; // null = general (despre utilizator, toate afacerile)
}

export interface MemorySaveResult {
  action: "creat" | "actualizat" | "neschimbat";
  id: string;
  title: string;
}

// Aceeași normalizare ca title_key din SQL.
export function titleKey(title: string): string {
  return title
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function words(title: string): Set<string> {
  return new Set(titleKey(title).split(" ").filter((w) => w.length > 2));
}

export function titleSimilarity(a: string, b: string): number {
  const A = words(a);
  const B = words(b);
  if (A.size === 0 || B.size === 0) return titleKey(a) === titleKey(b) ? 1 : 0;
  let common = 0;
  for (const w of A) if (B.has(w)) common++;
  return common / (A.size + B.size - common);
}

const SIMILAR = 0.75;

interface Existing {
  id: string;
  title: string;
  content: string;
  status: string;
  due_date: string | null;
}

function findMatch(rows: Existing[], title: string): Existing | null {
  const key = titleKey(title);
  const exact = rows.find((r) => titleKey(r.title) === key);
  if (exact) return exact;
  let best: Existing | null = null;
  let bestScore = 0;
  for (const r of rows) {
    const s = titleSimilarity(r.title, title);
    if (s > bestScore) {
      bestScore = s;
      best = r;
    }
  }
  return bestScore >= SIMILAR ? best : null;
}

async function update(existing: Existing, w: MemoryWrite): Promise<MemorySaveResult> {
  const incoming = w.content.trim();
  // Dacă textul nou e deja conținut, nu adăugăm nimic (salvare repetată).
  const already = existing.content.includes(incoming);
  const content = already
    ? existing.content
    : `${existing.content}\n\nActualizare ${new Date().toISOString().slice(0, 10)}: ${incoming}`;
  const status = w.open ? "deschis" : existing.status;
  const due_date = w.dueDate ?? existing.due_date;
  if (already && status === existing.status && due_date === existing.due_date) {
    return { action: "neschimbat", id: existing.id, title: existing.title };
  }
  const { error } = await db().from("memories").update({ content, status, due_date }).eq("id", existing.id);
  if (error) throw new Error(error.message);
  return { action: "actualizat", id: existing.id, title: existing.title };
}

export async function saveMemory(w: MemoryWrite): Promise<MemorySaveResult> {
  const supabase = db();
  const businessId = w.businessId ?? null;
  // Duplicatele se caută doar în aceeași afacere (sau printre cele generale).
  const base = () => {
    const q = supabase.from("memories").select("id, title, content, status, due_date").eq("kind", w.kind);
    return businessId ? q.eq("business_id", businessId) : q.is("business_id", null);
  };
  const { data: rows, error: readErr } = await base().order("created_at", { ascending: false }).limit(500);
  if (readErr) throw new Error(readErr.message);

  const match = findMatch((rows ?? []) as Existing[], w.title);
  if (match) return update(match, w);

  const { data, error } = await supabase
    .from("memories")
    .insert({
      kind: w.kind,
      title: w.title,
      content: w.content,
      status: w.open ? "deschis" : "inchis",
      due_date: w.dueDate,
      business_id: businessId,
      source: "ai",
    })
    .select("id")
    .single();

  if (error) {
    // 23505 = încălcare de index unic: altă salvare a creat-o între timp.
    if (error.code === "23505") {
      const { data: again } = await base().eq("title_key", titleKey(w.title)).maybeSingle();
      if (again) return update(again as Existing, w);
    }
    throw new Error(error.message);
  }
  return { action: "creat", id: data.id as string, title: w.title };
}
