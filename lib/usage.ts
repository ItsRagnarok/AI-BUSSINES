// Măsurarea costului real: fiecare apel către Claude devine un rând în
// usage_events, cu tokenii raportați de API și costul calculat după prețurile
// de mai jos (USD per 1M tokeni). Prețurile se salvează împreună cu rândul.
//
// Notă: thinking-ul e inclus în output_tokens (așa îl facturează API-ul).
// Cache: scrierea (5 min) costă 1,25 × input; citirea are preț separat.

import type { Anthropic } from "@/lib/anthropic";
import { db } from "@/lib/supabase";
import type { UsageSummary } from "@/lib/types";

export type { UsageSummary };

interface Price {
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
}

const PRICES: Record<string, Price> = {
  "claude-opus-5-5": { input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5 },
  "claude-opus-5": { input: 5, output: 25, cacheRead: 0.5, cacheWrite: 6.25 },
  "claude-opus-4-8": { input: 5, output: 25, cacheRead: 0.5, cacheWrite: 6.25 },
  "claude-sonnet-5-5": { input: 2, output: 10, cacheRead: 0.1, cacheWrite: 2.5 },
  "claude-sonnet-5": { input: 2, output: 10, cacheRead: 0.2, cacheWrite: 2.5 },
  "claude-haiku-5-5": { input: 0.1, output: 0.5, cacheRead: 0.01, cacheWrite: 0.125 },
  "claude-fable-5-2": { input: 8, output: 40, cacheRead: 0.2, cacheWrite: 10 },
};
const WEB_SEARCH_USD = 0.01; // 10 $ / 1.000 de căutări

export type Stage = "router" | "answer" | "critic" | "other";

export interface UsageEvent {
  stage: Stage;
  model: string;
  iteration: number;
  input_tokens: number;
  output_tokens: number;
  cache_read_tokens: number;
  cache_write_tokens: number;
  web_searches: number;
  tools: string[];
  cost_usd: number;
  duration_ms: number | null;
  price_known: boolean;
}


type AnyUsage = Anthropic.Messages.Usage | Anthropic.Beta.BetaUsage;

function priceFor(model: string): Price | null {
  if (PRICES[model]) return PRICES[model];
  // ID-uri cu sufix (ex. alias-uri): potrivire după prefix
  const key = Object.keys(PRICES).find((k) => model.startsWith(k));
  return key ? PRICES[key] : null;
}

export function costOf(model: string, u: { input: number; output: number; cacheRead: number; cacheWrite: number; web: number }): { usd: number; known: boolean } {
  const p = priceFor(model);
  const web = u.web * WEB_SEARCH_USD;
  if (!p) return { usd: web, known: false };
  const usd = (u.input * p.input + u.output * p.output + u.cacheRead * p.cacheRead + u.cacheWrite * p.cacheWrite) / 1_000_000 + web;
  return { usd, known: true };
}

export class UsageTracker {
  readonly events: UsageEvent[] = [];
  meta: Record<string, unknown> = {};

  record(stage: Stage, model: string, usage: AnyUsage | null | undefined, opts: { iteration?: number; tools?: string[]; durationMs?: number } = {}) {
    if (!usage) return;
    const input = usage.input_tokens ?? 0;
    const output = usage.output_tokens ?? 0;
    const cacheRead = usage.cache_read_input_tokens ?? 0;
    const cacheWrite = usage.cache_creation_input_tokens ?? 0;
    const web = usage.server_tool_use?.web_search_requests ?? 0;
    const { usd, known } = costOf(model, { input, output, cacheRead, cacheWrite, web });
    this.events.push({
      stage,
      model,
      iteration: opts.iteration ?? 0,
      input_tokens: input,
      output_tokens: output,
      cache_read_tokens: cacheRead,
      cache_write_tokens: cacheWrite,
      web_searches: web,
      tools: opts.tools ?? [],
      cost_usd: usd,
      duration_ms: opts.durationMs ?? null,
      price_known: known,
    });
  }

  summary(): UsageSummary {
    const s: UsageSummary = {
      total_usd: 0,
      input_tokens: 0,
      output_tokens: 0,
      cache_read_tokens: 0,
      cache_write_tokens: 0,
      web_searches: 0,
      calls: this.events.length,
      by_stage: {},
      models: [],
      price_unknown_models: [],
    };
    for (const e of this.events) {
      s.total_usd += e.cost_usd;
      s.input_tokens += e.input_tokens;
      s.output_tokens += e.output_tokens;
      s.cache_read_tokens += e.cache_read_tokens;
      s.cache_write_tokens += e.cache_write_tokens;
      s.web_searches += e.web_searches;
      const st = (s.by_stage[e.stage] ??= { usd: 0, calls: 0, input: 0, output: 0 });
      st.usd += e.cost_usd;
      st.calls += 1;
      st.input += e.input_tokens + e.cache_read_tokens + e.cache_write_tokens;
      st.output += e.output_tokens;
      if (!s.models.includes(e.model)) s.models.push(e.model);
      if (!e.price_known && !s.price_unknown_models.includes(e.model)) s.price_unknown_models.push(e.model);
    }
    s.total_usd = Math.round(s.total_usd * 1e6) / 1e6;
    return s;
  }

  // Scrie rândurile în usage_events. Nu oprește chatul dacă eșuează.
  async persist(conversationId: string, messageId: number | null) {
    if (this.events.length === 0) return;
    const rows = this.events.map((e) => ({
      conversation_id: conversationId,
      message_id: messageId,
      stage: e.stage,
      model: e.model,
      iteration: e.iteration,
      input_tokens: e.input_tokens,
      output_tokens: e.output_tokens,
      cache_read_tokens: e.cache_read_tokens,
      cache_write_tokens: e.cache_write_tokens,
      web_searches: e.web_searches,
      tools: e.tools,
      cost_usd: e.cost_usd,
      duration_ms: e.duration_ms,
      meta: { ...this.meta, price_known: e.price_known },
    }));
    const { error } = await db().from("usage_events").insert(rows);
    if (error) console.error("usage_events: nu am putut salva costul:", error.message);
  }
}
