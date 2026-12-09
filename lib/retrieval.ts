import { embedQuery, toPgVector } from "./embeddings";
import { EVIDENCE_LABELS, shortCitation, type SourceRow } from "./sources";
import { db } from "./supabase";

export interface RetrievedChunk {
  id: number;
  document_id: string;
  document_title: string;
  heading: string | null;
  content: string;
  specialist: string;
  score: number;
  category?: string | null;
  layer?: string | null; // 'expert' | 'upload' | null (= fundamente)
  source_keys?: string[];
  citations?: SourceRow[]; // sursele originale citate în fragment
}

export interface MemoryItem {
  id: string;
  kind: string;
  title: string;
  content: string;
  status: string;
  due_date?: string | null;
  pinned?: boolean;
  business_id?: string | null;
  created_at: string;
}

// Memoriile generale (fără afacere) plus cele ale afacerii alese.
// Fără afacere aleasă: toate.
// Ce memorii intră în context. Un spațiu de test (strict) vede doar memoriile
// lui; altfel: generalele plus cele ale afacerii, fără spațiile de test.
export interface MemoryScope {
  businessId: string | null;
  strict?: boolean;
  exclude?: string[];
}

function inScope(m: MemoryItem, scope: MemoryScope): boolean {
  if (scope.strict) return m.business_id === scope.businessId;
  if (m.business_id && scope.exclude?.includes(m.business_id)) return false;
  return !scope.businessId || !m.business_id || m.business_id === scope.businessId;
}

// Caută în bibliotecă cu mai multe interogări (rescrise de router), apoi
// deduplică și păstrează cele mai bune fragmente.
export async function searchLibrary(
  queries: string[],
  specialists: string[] | null,
  limit = 8,
): Promise<RetrievedChunk[]> {
  const supabase = db();
  const results = await Promise.all(
    queries.map(async (q) => {
      const embedding = await embedQuery(q);
      const { data, error } = await supabase.rpc("match_chunks", {
        query_text: q,
        query_embedding: toPgVector(embedding),
        match_count: limit,
        filter_specialists: specialists && specialists.length > 0 ? specialists : null,
      });
      if (error) throw error;
      return (data ?? []) as RetrievedChunk[];
    }),
  );

  const best = new Map<number, RetrievedChunk>();
  for (const list of results) {
    for (const chunk of list) {
      const prev = best.get(chunk.id);
      // Un fragment găsit de mai multe interogări urcă în clasament.
      if (prev) prev.score += chunk.score;
      else best.set(chunk.id, { ...chunk });
    }
  }
  const top = [...best.values()].sort((a, b) => b.score - a.score).slice(0, limit);
  await attachCitations(top);
  return top;
}

// Adaugă metadatele surselor originale citate în fiecare fragment.
async function attachCitations(chunks: RetrievedChunk[]): Promise<void> {
  const keys = [...new Set(chunks.flatMap((c) => c.source_keys ?? []))];
  if (keys.length === 0) return;
  const { data, error } = await db()
    .from("sources")
    .select("key, authors, year, title, venue, kind, evidence, status, url, doi, finding, caveats, verification_url")
    .in("key", keys);
  if (error) throw error;
  const byKey = new Map((data as SourceRow[]).map((s) => [s.key, s]));
  for (const c of chunks) {
    c.citations = (c.source_keys ?? []).map((k) => byKey.get(k)).filter((s): s is SourceRow => Boolean(s));
  }
}

// Memoria de bază, mereu inclusă: profil, obiective, decizii/experimente
// deschise, elemente fixate și cele mai recente înregistrări.
export async function loadCoreMemory(scope: MemoryScope = { businessId: null }): Promise<MemoryItem[]> {
  const supabase = db();
  const fields = "id, kind, title, content, status, due_date, pinned, business_id, created_at";
  // Spațiul de test: citim direct memoriile lui, ca să nu fie împinse afară de altele.
  const own = () => {
    const q = supabase.from("memories").select(fields);
    return scope.strict && scope.businessId ? q.eq("business_id", scope.businessId) : q;
  };
  const [core, recent] = await Promise.all([
    own()
      .or("kind.eq.profil,kind.eq.obiectiv,status.eq.deschis,pinned.eq.true")
      .order("created_at", { ascending: false })
      .limit(100),
    own().order("created_at", { ascending: false }).limit(40),
  ]);
  if (core.error) throw core.error;
  if (recent.error) throw recent.error;
  const map = new Map<string, MemoryItem>();
  for (const m of (core.data ?? []) as MemoryItem[]) if (inScope(m, scope)) map.set(m.id, m);
  let added = 0;
  for (const m of (recent.data ?? []) as MemoryItem[]) {
    if (added >= 12 || map.has(m.id) || !inScope(m, scope)) continue;
    map.set(m.id, m);
    added++;
  }
  return [...map.values()];
}

export async function searchMemories(queries: string[], limit = 6, scope: MemoryScope = { businessId: null }): Promise<MemoryItem[]> {
  const supabase = db();
  // Cerem mai multe, pentru că filtrul de spațiu se aplică după căutare.
  const count = scope.strict || scope.exclude?.length ? limit * 3 : limit;
  const lists = await Promise.all(
    queries.map(async (q) => {
      const { data, error } = await supabase.rpc("match_memories", { query_text: q, match_count: count, filter_business: scope.businessId });
      if (error) throw error;
      return (data ?? []) as MemoryItem[];
    }),
  );
  const map = new Map<string, MemoryItem>();
  for (const list of lists) for (const m of list) if (inScope(m, scope)) map.set(m.id, m);
  return [...map.values()].slice(0, limit);
}

function escapeXml(text: string): string {
  return text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttr(text: string): string {
  return escapeXml(text).replace(/"/g, "&quot;");
}

// O sursă originală, pe un rând: cheie, autori, titlu, nivel de încredere, rezerve.
export function formatCitation(s: SourceRow): string {
  const status = s.status === "contestat" ? " · CONTESTAT" : s.status === "retras" ? " · RETRAS (doar ca avertisment)" : "";
  const venue = s.venue ? `, ${s.venue}` : "";
  const caveat = s.caveats ? ` Rezerve: ${s.caveats}` : "";
  return `[@${s.key}] ${shortCitation(s)}. „${s.title}”${venue}. Nivel ${s.evidence} (${EVIDENCE_LABELS[s.evidence] ?? ""})${status}.${caveat}`;
}

export function formatLibrary(chunks: RetrievedChunk[]): string {
  if (chunks.length === 0) return "<biblioteca>(niciun fragment relevant găsit)</biblioteca>";
  const items = chunks
    .map((c, i) => {
      const strat = c.layer === "expert" ? "expert" : c.layer === "upload" ? "document încărcat" : "fundamente";
      const cites =
        c.citations && c.citations.length > 0
          ? `\n<surse_originale>\n${c.citations.map((s) => escapeXml(formatCitation(s))).join("\n")}\n</surse_originale>`
          : "";
      return `<fragment nr="${i + 1}" document="${escapeAttr(c.document_title)}" sectiune="${escapeAttr(c.heading ?? "")}" expert="${c.specialist}" strat="${strat}">\n${escapeXml(c.content)}${cites}\n</fragment>`;
    })
    .join("\n");
  return `<biblioteca>\n${items}\n</biblioteca>`;
}

// businessNames: id → nume, ca modelul să știe de care afacere ține fiecare memorie.
export function formatMemory(items: MemoryItem[], businessNames: Map<string, string> = new Map()): string {
  if (items.length === 0) return "<memorie>(goală — încă nu știu nimic despre afacerile utilizatorului)</memorie>";
  const order = ["profil", "obiectiv", "decizie", "experiment", "lectie", "fapt"];
  const sorted = [...items].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
  const lines = sorted.map((m) => {
    const status = m.status === "deschis" ? " [ÎN AȘTEPTARE]" : "";
    const today = new Date().toISOString().slice(0, 10);
    const overdue = m.due_date && m.due_date < today && m.status === "deschis" ? " [TERMEN DEPĂȘIT]" : "";
    const due = m.due_date ? ` (termen: ${m.due_date})${overdue}` : "";
    const biz = m.business_id ? ` [${escapeXml(businessNames.get(m.business_id) ?? "afacere necunoscută")}]` : "";
    return `- [${m.kind}]${biz}${status}${due} ${escapeXml(m.title)} (${m.created_at.slice(0, 10)}): ${escapeXml(m.content)}`;
  });
  return `<memorie>\n${lines.join("\n")}\n</memorie>`;
}
