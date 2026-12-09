import { config } from "@/lib/config";
import { embeddingsEnabled } from "@/lib/embeddings";
import { isUuid } from "@/lib/businesses";
import { db } from "@/lib/supabase";

export const runtime = "nodejs";

function modelLabel(id: string): string {
  const m = id.match(/^claude-(opus|sonnet|haiku|fable|mythos)-(\d+)(?:-(\d+))?$/);
  if (!m) return id;
  const family = m[1][0].toUpperCase() + m[1].slice(1);
  return `Claude ${family} ${m[2]}${m[3] ? `.${m[3]}` : ""}`;
}

// Date reale pentru panoul lateral: nimic inventat, doar ce există în baza de date.
// ?business=<id> → acțiunile și obiectivele generale plus cele ale afacerii.
export async function GET(request: Request) {
  const supabase = db();
  const business = new URL(request.url).searchParams.get("business");
  const scope = isUuid(business) ? `business_id.is.null,business_id.eq.${business}` : null;
  const [docs, open, goals, conversations, memoriesCount, sourcesCount] = await Promise.all([
    supabase.from("documents").select("specialist, chunk_count, layer"),
    (() => {
      const q = supabase
        .from("memories")
        .select("id, kind, title, due_date, created_at")
        .eq("status", "deschis")
        // Doar decizii și experimente; obiectivele au lista lor, altfel apar de două ori.
        .in("kind", ["decizie", "experiment"]);
      return (scope ? q.or(scope) : q).order("created_at", { ascending: false }).limit(6);
    })(),
    (() => {
      const q = supabase.from("memories").select("id, title, due_date").eq("kind", "obiectiv").eq("status", "deschis");
      return (scope ? q.or(scope) : q).order("created_at", { ascending: false }).limit(3);
    })(),
    supabase.from("conversations").select("id", { count: "exact", head: true }),
    supabase.from("memories").select("id", { count: "exact", head: true }),
    supabase.from("sources").select("key", { count: "exact", head: true }),
  ]);
  const firstError = [docs, open, goals, conversations, memoriesCount, sourcesCount].find((r) => r.error)?.error;
  if (firstError) return Response.json({ error: firstError.message }, { status: 500 });

  const categories: Record<string, number> = {};
  let chunks = 0;
  let expertModules = 0;
  for (const d of docs.data ?? []) {
    categories[d.specialist] = (categories[d.specialist] ?? 0) + 1;
    chunks += d.chunk_count;
    if (d.layer === "expert") expertModules++;
  }

  return Response.json({
    model: modelLabel(config.model),
    stats: {
      documents: docs.data?.length ?? 0,
      chunks,
      openItems: open.data?.length ?? 0,
      conversations: conversations.count ?? 0,
      memories: memoriesCount.count ?? 0,
      expertModules,
      sources: sourcesCount.count ?? 0,
    },
    categories,
    openItems: open.data ?? [],
    goals: goals.data ?? [],
    tools: {
      semanticSearch: embeddingsEnabled(),
      webSearch: true,
      calculators: true,
      memory: true,
    },
  });
}
