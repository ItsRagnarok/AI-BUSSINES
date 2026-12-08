// Împarte un document în fragmente pentru RAG.
// Strategie: pe titluri Markdown (H1–H3), apoi pe paragrafe, ~1500 de caractere
// cu suprapunere. Fiecare fragment își păstrează titlul secțiunii, ca să aibă
// sens și luat separat.

export interface Chunk {
  heading: string | null;
  content: string;
}

const TARGET = 1500;
const MAX = 2200;
const OVERLAP = 200;

export interface ParsedDoc {
  frontmatter: Record<string, string | string[]>;
  body: string;
}

// Frontmatter YAML minimal: `cheie: valoare` și `cheie: [a, b]`.
export function parseFrontmatter(raw: string): ParsedDoc {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { frontmatter: {}, body: raw };
  const frontmatter: Record<string, string | string[]> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!m) continue;
    const value = m[2].trim();
    if (value.startsWith("[") && value.endsWith("]")) {
      frontmatter[m[1]] = value
        .slice(1, -1)
        .split(",")
        .map((v) => v.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      frontmatter[m[1]] = value.replace(/^["']|["']$/g, "");
    }
  }
  return { frontmatter, body: raw.slice(match[0].length) };
}

interface Section {
  heading: string | null;
  text: string;
}

function splitSections(body: string): Section[] {
  const sections: Section[] = [];
  let heading: string | null = null;
  let buf: string[] = [];
  const flush = () => {
    const text = buf.join("\n").trim();
    if (text) sections.push({ heading, text });
    buf = [];
  };
  for (const line of body.split(/\r?\n/)) {
    const h = line.match(/^(#{1,3})\s+(.*)$/);
    if (h) {
      flush();
      heading = h[2].trim();
    } else {
      buf.push(line);
    }
  }
  flush();
  return sections;
}

function splitLong(text: string): string[] {
  if (text.length <= MAX) return [text];
  const paragraphs = text.split(/\n\s*\n/);
  const out: string[] = [];
  let current = "";
  for (const p of paragraphs) {
    // Un paragraf uriaș (ex. text extras din PDF fără rânduri goale) → tăiat pe propoziții.
    const pieces = p.length > MAX ? p.match(/[^.!?]+[.!?]+\s*|[^.!?]+$/g) ?? [p] : [p];
    for (const piece of pieces) {
      if (current.length + piece.length > TARGET && current.length > 0) {
        out.push(current.trim());
        current = current.slice(-OVERLAP) + "\n\n";
      }
      current += piece + (pieces.length === 1 ? "\n\n" : "");
    }
  }
  if (current.trim()) out.push(current.trim());
  // Ultimă plasă de siguranță pentru text fără punctuație.
  return out.flatMap((c) => {
    if (c.length <= MAX * 1.5) return [c];
    const parts: string[] = [];
    for (let i = 0; i < c.length; i += TARGET) parts.push(c.slice(Math.max(0, i - OVERLAP), i + TARGET));
    return parts;
  });
}

export function chunkDocument(body: string): Chunk[] {
  const sections = splitSections(body);
  const chunks: Chunk[] = [];
  // Secțiunile foarte scurte se lipesc de următoarea, ca să nu avem fragmente goale de sens.
  let carry: Section | null = null;
  for (const section of sections) {
    const merged: Section = carry
      ? { heading: carry.heading ?? section.heading, text: `${carry.text}\n\n${section.heading ? `${section.heading}\n` : ""}${section.text}` }
      : section;
    if (merged.text.length < 800) {
      carry = merged;
      continue;
    }
    carry = null;
    for (const piece of splitLong(merged.text)) {
      chunks.push({ heading: merged.heading, content: piece });
    }
  }
  if (carry) chunks.push({ heading: carry.heading, content: carry.text });
  return chunks;
}
