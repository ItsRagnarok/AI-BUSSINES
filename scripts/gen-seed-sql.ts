// Generează SQL pentru biblioteca expert (surse + documente + fragmente),
// identic cu ce scrie `npm run ingest` (aceeași sursă, același checksum), ca
// ingestia ulterioară să le recunoască drept neschimbate. Util când nu ai cheia
// service_role local: SQL-ul se poate rula în Supabase SQL Editor.
// Rulare: npx tsx scripts/gen-seed-sql.ts <director-ieșire>
// Atinge DOAR documentele din knowledge/expert; fundamentele nu sunt incluse.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chunkDocument, parseFrontmatter } from "../lib/chunking";
import { documentChecksum } from "../lib/ingest";
import { loadSourceFiles } from "../lib/source-files";
import { extractCitations, toSourceRow } from "../lib/sources";

const root = path.resolve("knowledge");
const outDir = process.argv[2];
if (!outDir) throw new Error("Dă directorul de ieșire.");
mkdirSync(outDir, { recursive: true });

const DQ = "$" + "kb" + "$";
const q = (s: string) => {
  if (s.includes(DQ)) throw new Error("delimiter collision");
  return `${DQ}${s}${DQ}`;
};
const qn = (s: string | null | undefined) => (s === null || s === undefined ? "null" : q(s));
const arr = (xs: string[]) => `array[${xs.map(q).join(",")}]::text[]`;

const { sources, errors } = await loadSourceFiles(path.join(root, "sources"));
if (errors.length) throw new Error(`Surse invalide:\n${errors.join("\n")}`);

// 1. Sursele (upsert).
const rows = [...sources.values()].map(toSourceRow);
let sql = `insert into public.sources (key, authors, year, title, venue, kind, evidence, status, url, doi, finding, caveats, verification_url) values\n`;
sql += rows
  .map(
    (r) =>
      `(${q(r.key)}, ${q(r.authors)}, ${r.year ?? "null"}, ${q(r.title)}, ${qn(r.venue)}, ${q(r.kind)}, ${q(r.evidence)}, ${q(r.status)}, ${qn(r.url)}, ${qn(r.doi)}, ${qn(r.finding)}, ${qn(r.caveats)}, ${qn(r.verification_url)})`,
  )
  .join(",\n");
sql += `\non conflict (key) do update set authors = excluded.authors, year = excluded.year, title = excluded.title, venue = excluded.venue, kind = excluded.kind, evidence = excluded.evidence, status = excluded.status, url = excluded.url, doi = excluded.doi, finding = excluded.finding, caveats = excluded.caveats, verification_url = excluded.verification_url, updated_at = now();\n`;
writeFileSync(path.join(outDir, "00-sources.sql"), sql);

// 2. Documentele expert.
const expertDir = path.join(root, "expert");
let n = 0;
for (const f of readdirSync(expertDir).sort()) {
  if (!f.endsWith(".md") || f === "README.md") continue;
  const raw = readFileSync(path.join(expertDir, f), "utf8");
  const { frontmatter: fm, body } = parseFrontmatter(raw);
  if (fm.layer !== "expert") continue;
  const title = typeof fm.title === "string" ? fm.title : path.basename(f, ".md");
  const specialist = String(fm.specialist);
  const tags = Array.isArray(fm.tags) ? fm.tags : [];
  const domains = Array.isArray(fm.domains) ? fm.domains : [specialist];
  const category = typeof fm.category === "string" ? fm.category : undefined;
  const source = `knowledge/expert/${f}`;
  const missing = extractCitations(body).filter((k) => !sources.has(k));
  if (missing.length) throw new Error(`${f}: citări fără sursă: ${missing.join(", ")}`);
  const checksum = documentChecksum({ title, specialist, body, category, layer: "expert", domains });
  const chunks = chunkDocument(body);
  let doc = `delete from public.documents where source = ${q(source)};\n`;
  doc += `with doc as (insert into public.documents(title, source, specialist, tags, checksum, char_count, chunk_count, category, layer, domains) values (${q(title)}, ${q(source)}, ${q(specialist)}, ${arr(tags)}, '${checksum}', ${body.length}, ${chunks.length}, ${qn(category)}, 'expert', ${arr(domains)}) returning id)\n`;
  doc += `insert into public.chunks(document_id, chunk_index, heading, content, specialist, domains, source_keys) select doc.id, v.i, v.h, v.c, ${q(specialist)}, ${arr(domains)}, v.k from doc, (values ${chunks
    .map((c, i) => `(${i}, ${c.heading ? q(c.heading) : "null::text"}, ${q(c.content)}, ${arr(extractCitations(c.content))})`)
    .join(",")}) as v(i, h, c, k);\n`;
  writeFileSync(path.join(outDir, `${String(++n).padStart(2, "0")}-${f.replace(/\.md$/, "")}.sql`), doc);
}
console.log(`${rows.length} surse, ${n} documente expert → ${outDir}`);
