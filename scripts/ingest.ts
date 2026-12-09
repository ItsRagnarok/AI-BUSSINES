// Indexează biblioteca (knowledge/: documente .md + surse .json) în Supabase.
// Rulare: npm run ingest   (citește .env.local)
// Aceeași logică rulează și din aplicație: Bibliotecă → „Sincronizează biblioteca”.

process.loadEnvFile?.(".env.local");

const { syncKnowledge } = await import("../lib/kb-sync");
const { embeddingsEnabled } = await import("../lib/embeddings");

console.log(`Embeddings: ${embeddingsEnabled() ? "Voyage" : "dezactivate (doar full-text)"}`);
const result = await syncKnowledge({ log: (l) => console.log(l) });
console.log(`Gata. ${result.newChunks} fragmente noi/actualizate, ${result.errors} erori.`);
if (result.errors > 0) process.exit(1);
export {};
