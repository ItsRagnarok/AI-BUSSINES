// Sursele originale ale bibliotecii expert (studii, cărți, rapoarte), cu nivel
// de încredere. În documente sunt citate cu [@cheie]; fiecare fragment își
// păstrează cheile, ca răspunsul să poată cita sursa originală.

import { z } from "zod/v4";

export const EVIDENCE_LEVELS = ["A", "B", "C", "D"] as const;

export const EVIDENCE_LABELS: Record<string, string> = {
  A: "dovadă solidă",
  B: "dovadă moderată",
  C: "cercetare din industrie",
  D: "experiență practică / opinie",
};

export const SourceSchema = z.object({
  key: z.string().regex(/^[a-z0-9][a-z0-9-]*$/, "cheie invalidă: doar a-z, 0-9 și cratimă"),
  authors: z.string().min(2),
  year: z.number().int().min(1700).max(2100).nullable(),
  title: z.string().min(2),
  venue: z.string().nullable().optional(),
  kind: z.enum([
    "meta-analysis",
    "experiment",
    "field-experiment",
    "observational",
    "academic-theory",
    "book-research",
    "industry-report",
    "practitioner",
    "case-study",
    "dataset",
  ]),
  evidence: z.enum(EVIDENCE_LEVELS),
  status: z.enum(["ok", "contestat", "retras"]).default("ok"),
  url: z.string().nullable().optional(),
  doi: z.string().nullable().optional(),
  finding: z.string().min(5),
  caveats: z.string().nullable().optional(),
  verified: z.literal(true, { error: "sursa nu e verificată (verified trebuie să fie true)" }),
  verification_url: z.string().min(8),
});

export type Source = z.infer<typeof SourceSchema>;

export interface SourceRow {
  key: string;
  authors: string;
  year: number | null;
  title: string;
  venue: string | null;
  kind: string;
  evidence: string;
  status: string;
  url: string | null;
  doi: string | null;
  finding: string | null;
  caveats: string | null;
  verification_url: string | null;
}

export function toSourceRow(s: Source): SourceRow {
  return {
    key: s.key,
    authors: s.authors,
    year: s.year,
    title: s.title,
    venue: s.venue ?? null,
    kind: s.kind,
    evidence: s.evidence,
    status: s.status,
    url: s.url ?? null,
    doi: s.doi ?? null,
    finding: s.finding,
    caveats: s.caveats ?? null,
    verification_url: s.verification_url,
  };
}

const CITATION = /\[@([a-z0-9][a-z0-9-]*)\]/g;

// Cheile citate într-un text, în ordinea primei apariții.
export function extractCitations(text: string): string[] {
  const keys = new Set<string>();
  for (const m of text.matchAll(CITATION)) keys.add(m[1]);
  return [...keys];
}

// „Kahneman & Tversky (1979)” — eticheta scurtă folosită în răspunsuri.
export function shortCitation(s: Pick<SourceRow, "authors" | "year">): string {
  const names = s.authors
    .split(/,|;| și | and | & /)
    .map((n) => n.trim())
    .filter(Boolean);
  const last = (n: string) => n.split(/\s+/).pop() ?? n;
  let who: string;
  if (names.length === 0) who = s.authors;
  else if (names.length === 1) who = names[0].includes(" ") && !/[A-Z]{2,}/.test(names[0]) ? last(names[0]) : names[0];
  else if (names.length === 2) who = `${last(names[0])} & ${last(names[1])}`;
  else who = `${last(names[0])} et al.`;
  return s.year ? `${who} (${s.year})` : who;
}
