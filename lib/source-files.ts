// Citește și validează fișierele de surse (knowledge/sources/*.json).
// Folosit de scripturile de ingestie și de validare (Node, nu în aplicație).
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { SourceSchema, type Source } from "./sources";

export interface LoadedSources {
  sources: Map<string, Source>;
  origin: Map<string, string>; // cheie → fișierul în care a apărut prima dată
  errors: string[];
}

// Aceeași cheie poate apărea în mai multe module; metadatele de bază trebuie să
// coincidă (altfel e probabil o confuzie între două lucrări diferite).
const IDENTITY_FIELDS = ["authors", "year", "title", "evidence", "status"] as const;

export async function loadSourceFiles(dir: string): Promise<LoadedSources> {
  const sources = new Map<string, Source>();
  const origin = new Map<string, string>();
  const errors: string[] = [];
  let files: string[] = [];
  try {
    files = (await readdir(dir)).filter((f) => f.endsWith(".json")).sort();
  } catch {
    return { sources, origin, errors };
  }
  for (const file of files) {
    let data: unknown;
    try {
      data = JSON.parse(await readFile(path.join(dir, file), "utf8"));
    } catch (e) {
      errors.push(`${file}: JSON invalid (${e instanceof Error ? e.message : e})`);
      continue;
    }
    if (!Array.isArray(data)) {
      errors.push(`${file}: trebuie să fie un array`);
      continue;
    }
    data.forEach((item, i) => {
      const parsed = SourceSchema.safeParse(item);
      const label = `${file}[${i}]${item && typeof item === "object" && "key" in item ? ` (${String((item as { key: unknown }).key)})` : ""}`;
      if (!parsed.success) {
        errors.push(`${label}: ${parsed.error.issues.map((x) => `${x.path.join(".")}: ${x.message}`).join("; ")}`);
        return;
      }
      const s = parsed.data;
      const prev = sources.get(s.key);
      if (prev) {
        const diff = IDENTITY_FIELDS.filter((f) => String(prev[f]).trim().toLowerCase() !== String(s[f]).trim().toLowerCase());
        if (diff.length > 0) errors.push(`${label}: cheia „${s.key}” există deja în ${origin.get(s.key)} cu alte date (${diff.join(", ")})`);
        return;
      }
      sources.set(s.key, s);
      origin.set(s.key, file);
    });
  }
  return { sources, origin, errors };
}
