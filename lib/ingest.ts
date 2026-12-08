import { createHash } from "node:crypto";
import { chunkDocument } from "./chunking";
import { embedDocuments, embeddingsEnabled, toPgVector } from "./embeddings";
import { extractCitations } from "./sources";
import { db } from "./supabase";

export interface IngestInput {
  title: string;
  source: string; // identificator unic (cale fișier sau "upload:<nume>")
  specialist: string;
  tags?: string[];
  body: string; // text / markdown, fără frontmatter
  // Biblioteca expert (opționale; documentele de bază nu le au):
  category?: string; // modulul, ex. "negotiation-science"
  layer?: "expert" | "upload";
  domains?: string[]; // toți experții care folosesc documentul
  knownSources?: Set<string>; // dacă e dat, citările [@cheie] trebuie să existe aici
}

// Același checksum ca înainte pentru documentele fără metadate noi, ca biblioteca
// deja importată să rămână „neschimbată” și să nu fie reprocesată.
export function documentChecksum(input: Pick<IngestInput, "title" | "specialist" | "body" | "category" | "layer" | "domains">): string {
  let payload = `${input.title}\n${input.specialist}\n${input.body}`;
  if (input.category || input.layer || (input.domains && input.domains.length > 0)) {
    payload += `\n${JSON.stringify({ category: input.category ?? null, layer: input.layer ?? null, domains: input.domains ?? [] })}`;
  }
  return createHash("sha256").update(payload).digest("hex");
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
  const checksum = documentChecksum(input);
  if (input.knownSources) {
    const missing = extractCitations(input.body).filter((k) => !input.knownSources!.has(k));
    if (missing.length > 0) throw new Error(`Citări fără sursă în ${input.source}: ${missing.join(", ")}`);
  }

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
    ...(input.category || input.layer || input.domains
      ? { category: input.category ?? null, layer: input.layer ?? null, domains: input.domains ?? [] }
      : {}),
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
    ...(input.domains ? { domains: input.domains } : {}),
    source_keys: extractCitations(c.content),
  }));
  for (let i = 0; i < rows.length; i += 200) {
    const { error } = await supabase.from("chunks").insert(rows.slice(i, i + 200));
    if (error) throw error;
  }

  return { documentId, chunks: chunks.length, skipped: false };
}
