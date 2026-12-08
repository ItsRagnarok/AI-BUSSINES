// Indexează toate fișierele .md din knowledge/ în Supabase.
// Rulare: npm run ingest   (citește .env.local)
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

process.loadEnvFile?.(".env.local");

const { parseFrontmatter } = await import("../lib/chunking");
const { ingestDocument } = await import("../lib/ingest");
const { embeddingsEnabled } = await import("../lib/embeddings");

const ROOT = path.resolve("knowledge");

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

const files = (await walk(ROOT)).sort();
console.log(`Găsite ${files.length} fișiere. Embeddings: ${embeddingsEnabled() ? "Voyage" : "dezactivate (doar full-text)"}`);

let total = 0;
for (const file of files) {
  const raw = await readFile(file, "utf8");
  const { frontmatter, body } = parseFrontmatter(raw);
  const rel = path.relative(process.cwd(), file).split(path.sep).join("/");
  const folder = path.basename(path.dirname(file));
  const title = typeof frontmatter.title === "string" ? frontmatter.title : path.basename(file, ".md");
  const specialist = typeof frontmatter.specialist === "string" ? frontmatter.specialist : folder;
  const tags = Array.isArray(frontmatter.tags) ? frontmatter.tags : [];
  const result = await ingestDocument({ title, source: rel, specialist, tags, body });
  total += result.chunks;
  console.log(`${result.skipped ? "neschimbat" : `${result.chunks} fragmente`.padEnd(12)}  ${rel}`);
}
console.log(`Gata. ${total} fragmente noi/actualizate.`);
