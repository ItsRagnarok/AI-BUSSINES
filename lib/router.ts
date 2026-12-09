import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod/v4";
import { anthropic } from "./anthropic";
import { config } from "./config";
import { SPECIALIST_IDS, SPECIALISTS, type SpecialistId } from "./specialists";
import type { UsageTracker } from "./usage";

const RouteSchema = z.object({
  specialists: z
    .array(z.enum(SPECIALIST_IDS))
    .describe("1-3 experți, în ordinea relevanței. Primul conduce răspunsul."),
  search_queries: z
    .array(z.string())
    .describe("1-3 interogări scurte în română pentru căutarea în bibliotecă (concepte cheie, nu propoziții lungi)."),
  needs_web: z.boolean().describe("true dacă răspunsul cere informații actuale de pe internet (prețuri, concurenți, știri)."),
  complexity: z.enum(["simplu", "complex"]).describe("simplu = întrebare scurtă/factuală; complex = strategie, plan, decizie."),
  title: z.string().describe("Titlu scurt (max 6 cuvinte) pentru conversație."),
});

export type Route = z.infer<typeof RouteSchema>;

const ROUTER_SYSTEM = `Ești routerul unui board de consultanți de business. Pentru mesajul utilizatorului decizi ce experți trebuie implicați și ce trebuie căutat în bibliotecă.

Experți disponibili:
${SPECIALIST_IDS.map((id) => `- ${id}: ${SPECIALISTS[id].short}`).join("\n")}

Reguli: alege 1 expert pentru întrebări înguste, 2–3 pentru strategii care ating mai multe domenii. Dacă e vorba de bani, prețuri sau rentabilitate, include finance. Dacă se cere un script, un hook, o reclamă, o postare, un text de vânzare sau analiza unui conținut care a mers, content conduce (primul); adaugă sales pentru scripturi de vânzare și psychology pentru obiecții. Interogările de căutare trebuie să acopere conceptele de care e nevoie pentru un răspuns de calitate (ex: „calcul LTV CAC SaaS”, „cadență cold email B2B”).`;

export function fallbackRoute(message: string): Route {
  return {
    specialists: ["strategy"],
    search_queries: [message.slice(0, 200)],
    needs_web: false,
    complexity: "complex",
    title: message.slice(0, 40),
  };
}

export async function routeMessage(message: string, recentContext: string, tracker?: UsageTracker, signal?: AbortSignal): Promise<Route> {
  const started = Date.now();
  try {
    const response = await anthropic().messages.parse({
      model: config.routerModel,
      max_tokens: 4000,
      output_config: { effort: "low", format: zodOutputFormat(RouteSchema) },
      system: ROUTER_SYSTEM,
      messages: [
        {
          role: "user",
          content: `${recentContext ? `<context_conversatie>\n${recentContext}\n</context_conversatie>\n\n` : ""}<mesaj>\n${message}\n</mesaj>`,
        },
      ],
    }, { signal });
    tracker?.record("router", response.model, response.usage, { durationMs: Date.now() - started });
    if (response.stop_reason === "refusal" || !response.parsed_output) return fallbackRoute(message);
    const route = response.parsed_output;
    const unique = [...new Set(route.specialists)].slice(0, 3) as SpecialistId[];
    return {
      ...route,
      specialists: unique.length > 0 ? unique : ["strategy"],
      search_queries: route.search_queries.filter((q) => q.trim()).slice(0, 3).concat(route.search_queries.length ? [] : [message.slice(0, 200)]),
    };
  } catch (err) {
    if (signal?.aborted) throw err;
    console.error("Router error, folosesc ruta implicită:", err);
    return fallbackRoute(message);
  }
}
