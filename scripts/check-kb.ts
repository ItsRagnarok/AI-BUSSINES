// Validează biblioteca expert înainte de import: npm run check:kb
// Erori (exit 1): frontmatter incomplet, citări fără sursă, surse invalide,
// chei duplicate cu date diferite, secțiuni obligatorii lipsă.
// Avertismente: surse necitate, paragrafe aproape identice (duplicare).
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { chunkDocument, parseFrontmatter } from "../lib/chunking";
import { loadSourceFiles } from "../lib/source-files";
import { extractCitations } from "../lib/sources";
import { SPECIALIST_IDS } from "../lib/specialists";

const ROOT = path.resolve("knowledge");
const EXPERT = path.join(ROOT, "expert");
const REQUIRED_SECTIONS = [/instrument/i, /întrebări de contestare/i, /limitele dovezilor/i];

const errors: string[] = [];
const warnings: string[] = [];

const { sources, errors: sourceErrors } = await loadSourceFiles(path.join(ROOT, "sources"));
errors.push(...sourceErrors);

async function mdFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
  const out: string[] = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await mdFiles(full)));
    else if (e.name.endsWith(".md") && e.name !== "README.md") out.push(full);
  }
  return out.sort();
}

// Paragrafe ca seturi de 5-grame de cuvinte, pentru detectarea duplicării.
function paragraphs(body: string): string[] {
  return body
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\[@[a-z0-9-]+\]/g, "").trim())
    .filter((p) => p.split(/\s+/).length >= 40 && !p.startsWith("|"));
}
function shingles(text: string): Set<string> {
  const words = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i + 5 <= words.length; i++) out.add(words.slice(i, i + 5).join(" "));
  return out;
}
function jaccard(a: Set<string>, b: Set<string>): number {
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter || 1);
}

const allFiles = await mdFiles(ROOT);
const expertFiles = allFiles.filter((f) => f.startsWith(EXPERT + path.sep));
const indexed: { file: string; para: string; sh: Set<string> }[] = [];
for (const file of allFiles) {
  const { body } = parseFrontmatter(await readFile(file, "utf8"));
  for (const para of paragraphs(body)) indexed.push({ file, para, sh: shingles(para) });
}

const cited = new Set<string>();
const rows: string[] = [];
for (const file of expertFiles) {
  const rel = path.relative(process.cwd(), file);
  const raw = await readFile(file, "utf8");
  const { frontmatter: fm, body } = parseFrontmatter(raw);
  if (typeof fm.title !== "string" || !fm.title) errors.push(`${rel}: lipsește title`);
  if (typeof fm.specialist !== "string" || !SPECIALIST_IDS.includes(fm.specialist as never))
    errors.push(`${rel}: specialist invalid (${String(fm.specialist)}); permis: ${SPECIALIST_IDS.join(", ")}`);
  if (!Array.isArray(fm.domains) || fm.domains.length === 0) errors.push(`${rel}: lipsește domains`);
  else for (const d of fm.domains) if (!SPECIALIST_IDS.includes(d as never)) errors.push(`${rel}: domeniu necunoscut „${d}”`);
  if (typeof fm.category !== "string" || !/^[a-z0-9-]+$/.test(fm.category)) errors.push(`${rel}: category lipsă sau invalidă`);
  if (fm.layer !== "expert") errors.push(`${rel}: layer trebuie să fie „expert”`);

  const headings = [...body.matchAll(/^#{2,3}\s+(.*)$/gm)].map((m) => m[1]);
  for (const re of REQUIRED_SECTIONS) if (!headings.some((h) => re.test(h))) errors.push(`${rel}: lipsește secțiunea ${re.source}`);

  const keys = extractCitations(body);
  for (const k of keys) {
    cited.add(k);
    if (!sources.has(k)) errors.push(`${rel}: citare fără sursă [@${k}]`);
  }
  const words = body.split(/\s+/).filter(Boolean).length;
  const chunks = chunkDocument(body);
  const levels = { A: 0, B: 0, C: 0, D: 0 } as Record<string, number>;
  for (const k of keys) {
    const s = sources.get(k);
    if (s) levels[s.evidence]++;
  }
  rows.push(
    `${path.basename(file).padEnd(44)} ${String(words).padStart(6)} cuv  ${String(chunks.length).padStart(3)} fragm  ${String(keys.length).padStart(3)} surse  A${levels.A} B${levels.B} C${levels.C} D${levels.D}`,
  );

  // Duplicare: paragrafe aproape identice cu alt document (fundamente sau expert).
  const { body: b } = parseFrontmatter(raw);
  for (const para of paragraphs(b)) {
    const sh = shingles(para);
    for (const other of indexed) {
      if (other.file === file) continue;
      const j = jaccard(sh, other.sh);
      if (j >= 0.35) {
        warnings.push(
          `${rel}: paragraf ${Math.round(j * 100)}% similar cu ${path.relative(process.cwd(), other.file)} — „${para.slice(0, 70)}…”`,
        );
        break;
      }
    }
  }
}

for (const key of sources.keys()) if (!cited.has(key)) warnings.push(`sursă necitată: ${key}`);

console.log(`Module expert: ${expertFiles.length} · surse: ${sources.size}\n`);
if (rows.length) console.log(rows.join("\n") + "\n");
if (warnings.length) console.log(`Avertismente (${warnings.length}):\n- ${warnings.join("\n- ")}\n`);
if (errors.length) {
  console.log(`ERORI (${errors.length}):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("OK: biblioteca expert e validă.");
