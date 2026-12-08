import { embedQuery, toPgVector } from "./embeddings";
import { db } from "./supabase";

export interface RetrievedChunk {
  id: number;
  document_id: string;
  document_title: string;
  heading: string | null;
  content: string;
  specialist: string;
  score: number;
}

export interface MemoryItem {
  id: string;
  kind: string;
  title: string;
  content: string;
  status: string;
  due_date?: string | null;
  pinned?: boolean;
  created_at: string;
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
  return [...best.values()].sort((a, b) => b.score - a.score).slice(0, limit);
}

// Memoria de bază, mereu inclusă: profil, obiective, decizii/experimente
// deschise, elemente fixate și cele mai recente înregistrări.
export async function loadCoreMemory(): Promise<MemoryItem[]> {
  const supabase = db();
  const [core, recent] = await Promise.all([
    supabase
      .from("memories")
      .select("id, kind, title, content, status, due_date, pinned, created_at")
      .or("kind.eq.profil,kind.eq.obiectiv,status.eq.deschis,pinned.eq.true")
      .order("created_at", { ascending: false })
      .limit(40),
    supabase
      .from("memories")
      .select("id, kind, title, content, status, due_date, pinned, created_at")
      .order("created_at", { ascending: false })
      .limit(12),
  ]);
  if (core.error) throw core.error;
  if (recent.error) throw recent.error;
  const map = new Map<string, MemoryItem>();
  for (const m of [...(core.data ?? []), ...(recent.data ?? [])]) map.set(m.id, m);
  return [...map.values()];
}

export async function searchMemories(queries: string[], limit = 6): Promise<MemoryItem[]> {
  const supabase = db();
  const lists = await Promise.all(
    queries.map(async (q) => {
      const { data, error } = await supabase.rpc("match_memories", { query_text: q, match_count: limit });
      if (error) throw error;
      return (data ?? []) as MemoryItem[];
    }),
  );
  const map = new Map<string, MemoryItem>();
  for (const list of lists) for (const m of list) map.set(m.id, m);
  return [...map.values()].slice(0, limit);
}

function escapeXml(text: string): string {
  return text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function formatLibrary(chunks: RetrievedChunk[]): string {
  if (chunks.length === 0) return "<biblioteca>(niciun fragment relevant găsit)</biblioteca>";
  const items = chunks
    .map(
      (c, i) =>
        `<fragment nr="${i + 1}" sursa="${escapeXml(c.document_title)}" sectiune="${escapeXml(c.heading ?? "")}" expert="${c.specialist}">\n${escapeXml(c.content)}\n</fragment>`,
    )
    .join("\n");
  return `<biblioteca>\n${items}\n</biblioteca>`;
}

export function formatMemory(items: MemoryItem[]): string {
  if (items.length === 0) return "<memorie>(goală — încă nu știu nimic despre afacerile utilizatorului)</memorie>";
  const order = ["profil", "obiectiv", "decizie", "experiment", "lectie", "fapt"];
  const sorted = [...items].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
  const lines = sorted.map((m) => {
    const status = m.status === "deschis" ? " [ÎN AȘTEPTARE]" : "";
    const due = m.due_date ? ` (termen: ${m.due_date})` : "";
    return `- [${m.kind}]${status}${due} ${escapeXml(m.title)} (${m.created_at.slice(0, 10)}): ${escapeXml(m.content)}`;
  });
  return `<memorie>\n${lines.join("\n")}\n</memorie>`;
}
