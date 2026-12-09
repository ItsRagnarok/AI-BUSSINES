// Sincronizarea bibliotecii din fișierele knowledge/ în Supabase.
// Folosită de `npm run ingest` (local) și de POST /api/admin/sync-library
// (butonul din pagina Bibliotecă, rulează pe Vercel cu cheia de acolo).
//
// Idempotentă: sursele se actualizează (upsert pe cheie), iar documentele cu
// același conținut sunt sărite (checksum), deci rularea repetată nu dublează nimic.
// Documentele încărcate din aplicație (upload:…) nu sunt atinse.

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parseFrontmatter } from "./chunking";
import { ingestDocument } from "./ingest";
import { loadSourceFiles } from "./source-files";
import { toSourceRow } from "./sources";
import { db } from "./supabase";

export interface SyncDocResult {
  source: string;
  title: string;
  status: "nou" | "actualizat" | "neschimbat" | "eroare";
  chunks: number;
  error?: string;
}

export interface SyncResult {
  sources: number;
  documents: SyncDocResult[];
  newChunks: number;
  errors: number;
}

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) return walk(full);
      return Promise.resolve(e.name.endsWith(".md") && e.name !== "README.md" ? [full] : []);
    }),
  );
  return files.flat();
}

export async function syncKnowledge(opts: { root?: string; log?: (line: string) => void } = {}): Promise<SyncResult> {
  const cwd = process.cwd();
  const root = opts.root ?? path.join(cwd, "knowledge");
  const log = opts.log ?? (() => {});

  // 1. Sursele originale: validate întâi; dacă una e invalidă, nu scriem nimic.
  const { sources, errors } = await loadSourceFiles(path.join(root, "sources"));
  if (errors.length > 0) throw new Error(`Surse invalide:\n- ${errors.join("\n- ")}`);
  const rows = [...sources.values()].map((s) => ({ ...toSourceRow(s), updated_at: new Date().toISOString() }));
  for (let i = 0; i < rows.length; i += 200) {
    const { error } = await db().from("sources").upsert(rows.slice(i, i + 200), { onConflict: "key" });
    if (error) throw new Error(`Surse: ${error.message}`);
  }
  log(`Surse: ${rows.length}`);
  const knownSources = new Set(sources.keys());

  // 2. Documentele, unul câte unul; o eroare la un document nu le oprește pe celelalte.
  const { data: before } = await db().from("documents").select("source");
  const existed = new Set((before ?? []).map((d) => d.source as string));

  const files = (await walk(root)).sort();
  const documents: SyncDocResult[] = [];
  let newChunks = 0;
  for (const file of files) {
    const rel = path.relative(cwd, file).split(path.sep).join("/");
    let title = path.basename(file, ".md");
    try {
      const raw = await readFile(file, "utf8");
      const { frontmatter, body } = parseFrontmatter(raw);
      const folder = path.basename(path.dirname(file));
      if (typeof frontmatter.title === "string") title = frontmatter.title;
      const specialist = typeof frontmatter.specialist === "string" ? frontmatter.specialist : folder;
      const tags = Array.isArray(frontmatter.tags) ? frontmatter.tags : [];
      const expert = frontmatter.layer === "expert";
      const result = await ingestDocument({
        title,
        source: rel,
        specialist,
        tags,
        body,
        ...(expert
          ? {
              layer: "expert" as const,
              category: typeof frontmatter.category === "string" ? frontmatter.category : undefined,
              domains: Array.isArray(frontmatter.domains) ? frontmatter.domains : [specialist],
              knownSources,
            }
          : {}),
      });
      const status = result.skipped ? "neschimbat" : existed.has(rel) ? "actualizat" : "nou";
      if (!result.skipped) newChunks += result.chunks;
      documents.push({ source: rel, title, status, chunks: result.chunks });
      log(`${status.padEnd(10)} ${result.chunks} fragm.  ${rel}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : (err as { message?: string })?.message ?? String(err);
      documents.push({ source: rel, title, status: "eroare", chunks: 0, error: message });
      log(`EROARE     ${rel}: ${message}`);
    }
  }
  return { sources: rows.length, documents, newChunks, errors: documents.filter((d) => d.status === "eroare").length };
}
