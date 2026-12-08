import { config } from "./config";

// Embeddings prin Voyage AI (recomandat de Anthropic, multilingv, inclusiv română).
// Opțional: fără VOYAGE_API_KEY, căutarea rulează doar full-text (tot funcționează).

const VOYAGE_URL = "https://api.voyageai.com/v1/embeddings";
const BATCH = 64;

export function embeddingsEnabled(): boolean {
  return Boolean(config.voyageApiKey);
}

async function callVoyage(input: string[], inputType: "document" | "query"): Promise<number[][]> {
  const res = await fetch(VOYAGE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.voyageApiKey}`,
    },
    body: JSON.stringify({
      input,
      model: config.voyageModel,
      input_type: inputType,
      output_dimension: 1024,
    }),
  });
  if (!res.ok) {
    throw new Error(`Voyage embeddings a eșuat (${res.status}): ${await res.text()}`);
  }
  const json = (await res.json()) as { data: { embedding: number[]; index: number }[] };
  return json.data.sort((a, b) => a.index - b.index).map((d) => d.embedding);
}

export async function embedDocuments(texts: string[]): Promise<(number[] | null)[]> {
  if (!embeddingsEnabled()) return texts.map(() => null);
  const out: number[][] = [];
  for (let i = 0; i < texts.length; i += BATCH) {
    out.push(...(await callVoyage(texts.slice(i, i + BATCH), "document")));
  }
  return out;
}

export async function embedQuery(text: string): Promise<number[] | null> {
  if (!embeddingsEnabled()) return null;
  const [vec] = await callVoyage([text], "query");
  return vec;
}

// pgvector acceptă formatul text "[0.1,0.2,...]".
export function toPgVector(vec: number[] | null): string | null {
  return vec ? `[${vec.join(",")}]` : null;
}
