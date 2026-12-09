import { syncKnowledge } from "@/lib/kb-sync";

// Sincronizează biblioteca (knowledge/ din repo) în Supabase.
// Protejată de login (proxy.ts). Fișierele knowledge/ sunt incluse în funcție
// prin outputFileTracingIncludes din next.config.ts.
export const runtime = "nodejs";
export const maxDuration = 300;

export async function POST() {
  try {
    const result = await syncKnowledge();
    return Response.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : (err as { message?: string })?.message ?? String(err);
    return Response.json({ error: message }, { status: 500 });
  }
}
