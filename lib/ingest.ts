import { createHash } from "node:crypto";
import { chunkDocument } from "./chunking";
import { embedDocuments, embeddingsEnabled, toPgVector } from "./embeddings";
import { db } from "./supabase";

export interface IngestInput {
  title: string;
  source: string; // identificator unic (cale fișier sau "upload:<nume>")
  specialist: string;
  tags?: string[];
  body: string; // text / markdown, fără frontmatter
}

export interface IngestResult {
  documentId: string;
  chunks: number;
  skipped: boolean;
}

// Indexează un document: fragmentează, calculează embeddings (dacă e configurat
// Voyage) și scrie în Supabase. Idempotent: dacă sursa există cu același
// conținut, nu face nimic; dacă s-a schimbat, înlocuiește fragmentele.
export async function ingestDocument(input: IngestInput): Promise<IngestResult> {
  const supabase = db();
  const checksum = createHash("sha256").update(`${input.title}\n${input.specialist}\n${input.body}`).digest("hex");

  const { data: existing, error: findErr } = await supabase
    .from("documents")
    .select("id, checksum")
    .eq("source", input.source)
    .maybeSingle();
  if (findErr) throw findErr;
  if (existing && existing.checksum === checksum) {
    // Neschimbat. Excepție: Voyage a fost activat după indexare și fragmentele
    // nu au încă embeddings → le reprocesăm ca să intre în căutarea semantică.
    let missingEmbeddings = false;
    if (embeddingsEnabled()) {
      const { count, error } = await supabase
        .from("chunks")
        .select("id", { count: "exact", head: true })
        .eq("document_id", existing.id)
        .is("embedding", null);
      if (error) throw error;
      missingEmbeddings = (count ?? 0) > 0;
    }
    if (!missingEmbeddings) return { documentId: existing.id, chunks: 0, skipped: true };
  }

  const chunks = chunkDocument(input.body);
  if (chunks.length === 0) throw new Error("Documentul nu conține text.");

  // Titlul documentului + titlul secțiunii intră în textul pentru embedding,
  // ca fragmentul să fie găsit și când întrebarea folosește alți termeni.
  const embeddings = await embedDocuments(
    chunks.map((c) => `${input.title}${c.heading ? ` — ${c.heading}` : ""}\n\n${c.content}`),
  );

  const docRow = {
    title: input.title,
    source: input.source,
    specialist: input.specialist,
    tags: input.tags ?? [],
    checksum,
    char_count: input.body.length,
    chunk_count: chunks.length,
    updated_at: new Date().toISOString(),
  };

  let documentId: string;
  if (existing) {
    documentId = existing.id;
    const { error } = await supabase.from("documents").update(docRow).eq("id", documentId);
    if (error) throw error;
    const { error: delErr } = await supabase.from("chunks").delete().eq("document_id", documentId);
    if (delErr) throw delErr;
  } else {
    const { data, error } = await supabase.from("documents").insert(docRow).select("id").single();
    if (error) throw error;
    documentId = data.id;
  }

  const rows = chunks.map((c, i) => ({
    document_id: documentId,
    chunk_index: i,
    heading: c.heading,
    content: c.content,
    specialist: input.specialist,
    embedding: toPgVector(embeddings[i]),
  }));
  for (let i = 0; i < rows.length; i += 200) {
    const { error } = await supabase.from("chunks").insert(rows.slice(i, i + 200));
    if (error) throw error;
  }

  return { documentId, chunks: chunks.length, skipped: false };
}
