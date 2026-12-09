import { Anthropic, anthropic } from "@/lib/anthropic";
import { config } from "@/lib/config";
import { ADVISOR_SYSTEM_PROMPT, BOARD_MEETING_INSTRUCTION, CRITIC_SYSTEM_PROMPT } from "@/lib/prompts";
import { formatLibrary, formatMemory, loadCoreMemory, searchLibrary, searchMemories, type MemoryItem } from "@/lib/retrieval";
import { routeMessage } from "@/lib/router";
import { SPECIALISTS, isSpecialistId, type SpecialistId } from "@/lib/specialists";
import { db } from "@/lib/supabase";
import { TOOL_LABELS, WEB_SEARCH_TOOL, clientTools, runTool } from "@/lib/tools";
import { shortCitation } from "@/lib/sources";
import { UsageTracker } from "@/lib/usage";
import type { ChatEvent, ChatRequest, SourceRef, WebSourceRef } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 300;

const MAX_ITERATIONS = 10;
const HISTORY_LIMIT = 20;
const FALLBACK_BETA = "server-side-fallback-2026-07-01";

type BetaMessageParam = Anthropic.Beta.BetaMessageParam;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as ChatRequest | null;
  const message = body?.message?.trim();
  if (!message) return Response.json({ error: "Mesaj gol" }, { status: 400 });
  if (message.length > 30000) return Response.json({ error: "Mesaj prea lung" }, { status: 400 });

  const supabase = db();
  let conversationId = body?.conversationId ?? null;
  let isNew = false;
  if (!conversationId) {
    const { data, error } = await supabase.from("conversations").insert({}).select("id").single();
    if (error) return Response.json({ error: error.message }, { status: 500 });
    conversationId = data.id as string;
    isNew = true;
  }

  const { data: historyRows, error: histErr } = await supabase
    .from("messages")
    .select("role, content, metadata")
    .eq("conversation_id", conversationId)
    .order("id", { ascending: false })
    .limit(HISTORY_LIMIT);
  if (histErr) return Response.json({ error: histErr.message }, { status: 500 });
  const history = (historyRows ?? []).reverse();

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const emit = (event: ChatEvent) => controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
      try {
        await handleChat({ message, body: body!, conversationId: conversationId!, isNew, history, emit, signal: request.signal });
      } catch (err) {
        console.error(err);
        emit({ type: "error", message: describeError(err) });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-cache, no-transform" },
  });
}

function describeError(err: unknown): string {
  if (err instanceof Anthropic.AuthenticationError) return "Cheia Claude API (ANTHROPIC_API_KEY) lipsește sau e invalidă.";
  if (err instanceof Anthropic.RateLimitError) return "Limită de rată atinsă la Claude API. Încearcă din nou peste puțin timp.";
  if (err instanceof Anthropic.APIError) return `Eroare Claude API (${err.status}): ${err.message}`;
  if (err instanceof Error) return err.message;
  return "Eroare necunoscută";
}

interface HandleArgs {
  message: string;
  body: ChatRequest;
  conversationId: string;
  isNew: boolean;
  history: { role: string; content: string; metadata: Record<string, unknown> | null }[];
  emit: (e: ChatEvent) => void;
  signal: AbortSignal;
}

async function handleChat({ message, body, conversationId, isNew, history, emit, signal }: HandleArgs) {
  const supabase = db();
  const client = anthropic();

  // 1. Rutare: ce experți și ce căutăm.
  emit({ type: "status", message: "Analizez întrebarea…" });
  const recentContext = history
    .slice(-4)
    .map((m) => `${m.role === "user" ? "Utilizator" : "Advisor"}: ${m.content.slice(0, 800)}`)
    .join("\n");
  const tracker = new UsageTracker();
  const route = await routeMessage(message, recentContext, tracker);
  const manual = (body.specialists ?? []).filter(isSpecialistId);
  const specialists: SpecialistId[] = manual.length > 0 ? manual : route.specialists;
  const board = Boolean(body.board);
  const useWeb = body.research === "on" || (body.research !== "off" && route.needs_web);

  const effort = route.complexity === "complex" || board ? "high" : "medium";
  tracker.meta = {
    specialists,
    lead: specialists[0],
    complexity: route.complexity,
    effort,
    board,
    web: useWeb,
    critic_requested: body.critic !== false,
  };
  emit({ type: "meta", conversationId, specialists, title: isNew ? route.title : undefined, web: useWeb });

  // 2. RAG: bibliotecă + memorie, în paralel.
  emit({ type: "status", message: "Caut în bibliotecă și în memorie…" });
  const [chunks, coreMemory, relatedMemory] = await Promise.all([
    searchLibrary(route.search_queries, board ? null : specialists, 10),
    loadCoreMemory(),
    searchMemories(route.search_queries, 6),
  ]);
  const memoryMap = new Map<string, MemoryItem>();
  for (const m of [...coreMemory, ...relatedMemory]) memoryMap.set(m.id, m);

  const sources: SourceRef[] = chunks.map((c) => ({
    title: c.document_title,
    heading: c.heading,
    specialist: c.specialist,
    excerpt: c.content.replace(/\s*\[@[a-z0-9-]+\]/g, "").slice(0, 280),
    layer: c.layer ?? null,
    citations: (c.citations ?? []).map((s) => ({
      key: s.key,
      label: shortCitation(s),
      title: s.title,
      evidence: s.evidence,
      status: s.status,
      url: s.doi ? `https://doi.org/${s.doi}` : s.url,
    })),
  }));
  emit({ type: "sources", sources });

  // 3. Construim conversația. Contextul variabil intră în mesajul curent,
  //    promptul de sistem rămâne stabil (cache).
  const messages: BetaMessageParam[] = [];
  for (const m of history) {
    const critique = typeof m.metadata?.critique === "string" ? `\n\n---\n**Avocatul diavolului:**\n${m.metadata.critique}` : "";
    messages.push({ role: m.role === "user" ? "user" : "assistant", content: (m.content || "(gol)") + critique });
  }
  const lead = specialists.map((id) => `${SPECIALISTS[id].name} (${id})`).join(", ");
  const directive = [
    `Experți implicați: ${lead}. Primul conduce răspunsul.`,
    board ? BOARD_MEETING_INSTRUCTION : "",
    useWeb ? "Ai acces la căutare web: folosește-o pentru date actuale și citează sursele." : "",
    `Data de azi: ${new Date().toISOString().slice(0, 10)}.`,
  ]
    .filter(Boolean)
    .join("\n");
  messages.push({
    role: "user",
    content: `${formatMemory([...memoryMap.values()])}\n\n${formatLibrary(chunks)}\n\n<instructiuni_runda>\n${directive}\n</instructiuni_runda>\n\n<intrebare>\n${message}\n</intrebare>`,
  });

  const tools: Anthropic.Beta.BetaToolUnion[] = [...clientTools(), ...(useWeb ? [WEB_SEARCH_TOOL] : [])];

  // 4. Bucla agentică: Claude răspunde, apelează unelte, continuă.
  emit({ type: "status", message: specialists.length > 1 || board ? "Board-ul analizează…" : `${SPECIALISTS[specialists[0]].name} lucrează…` });
  let answer = "";
  const toolsUsed: string[] = [];
  const webSources = new Map<string, WebSourceRef>();
  let container: string | undefined;

  for (let iteration = 0; iteration < MAX_ITERATIONS; iteration++) {
    const started = Date.now();
    const stream = client.beta.messages.stream(
      {
        model: config.model,
        max_tokens: 32000,
        betas: [FALLBACK_BETA],
        fallbacks: "default",
        thinking: { type: "adaptive", display: "summarized" },
        output_config: { effort },
        system: [{ type: "text", text: ADVISOR_SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
        tools,
        messages,
        ...(container ? { container } : {}),
      },
      { signal },
    );

    for await (const event of stream) {
      if (event.type === "content_block_start") {
        const block = event.content_block;
        if (block.type === "server_tool_use") {
          emit({ type: "tool", name: block.name, label: TOOL_LABELS[block.name] ?? block.name });
        } else if (block.type === "tool_use") {
          emit({ type: "tool", name: block.name, label: TOOL_LABELS[block.name] ?? block.name });
        } else if (block.type === "text" && answer && !answer.endsWith("\n")) {
          answer += "\n\n";
          emit({ type: "text", delta: "\n\n" });
        }
      } else if (event.type === "content_block_delta") {
        if (event.delta.type === "text_delta") {
          answer += event.delta.text;
          emit({ type: "text", delta: event.delta.text });
        } else if (event.delta.type === "thinking_delta") {
          emit({ type: "thinking", delta: event.delta.thinking });
        }
      }
    }

    const final = await stream.finalMessage();
    if (final.container?.id) container = final.container.id;
    tracker.record("answer", final.model, final.usage, {
      iteration,
      durationMs: Date.now() - started,
      tools: final.content.filter((b) => b.type === "tool_use" || b.type === "server_tool_use").map((b) => (b as { name: string }).name),
    });

    for (const block of final.content) {
      if (block.type === "web_search_tool_result" && Array.isArray(block.content)) {
        for (const r of block.content) {
          if (r.type === "web_search_result") webSources.set(r.url, { url: r.url, title: r.title });
        }
      }
    }

    if (final.stop_reason === "refusal") {
      const note = "\n\n_(Modelul a refuzat să continue această cerere.)_";
      answer += note;
      emit({ type: "text", delta: note });
      break;
    }
    if (final.stop_reason === "pause_turn") {
      messages.push({ role: "assistant", content: final.content });
      continue;
    }
    const toolUses = final.content.filter((b): b is Anthropic.Beta.BetaToolUseBlock => b.type === "tool_use");
    if (final.stop_reason !== "tool_use" || toolUses.length === 0) break;

    messages.push({ role: "assistant", content: final.content });
    const results: Anthropic.Beta.BetaToolResultBlockParam[] = [];
    for (const use of toolUses) {
      toolsUsed.push(use.name);
      const result = await runTool(use.name, use.input);
      results.push({ type: "tool_result", tool_use_id: use.id, content: result.content, is_error: result.isError });
      emit({ type: "tool_result", name: use.name, label: TOOL_LABELS[use.name] ?? use.name, ok: !result.isError });
    }
    messages.push({ role: "user", content: results });
  }

  // 5. Avocatul diavolului: un pas separat care stresează răspunsul.
  let critique: string | undefined;
  const wantCritic = body.critic !== false && answer.length > 600;
  if (wantCritic && !signal.aborted) {
    emit({ type: "critic_start" });
    critique = "";
    const criticStarted = Date.now();
    const criticStream = client.beta.messages.stream(
      {
        model: config.criticModel,
        max_tokens: 8000,
        betas: [FALLBACK_BETA],
        fallbacks: "default",
        output_config: { effort: "medium" },
        system: CRITIC_SYSTEM_PROMPT,
        messages: [
          {
            role: "user",
            content: `${formatMemory([...memoryMap.values()])}\n\n<intrebare>\n${message}\n</intrebare>\n\n<raspuns_board>\n${answer}\n</raspuns_board>`,
          },
        ],
      },
      { signal },
    );
    criticStream.on("text", (delta) => {
      critique += delta;
      emit({ type: "critic", delta });
    });
    const criticFinal = await criticStream.finalMessage();
    tracker.record("critic", criticFinal.model, criticFinal.usage, { durationMs: Date.now() - criticStarted });
    if (criticFinal.stop_reason === "refusal") critique = undefined;
  }

  // 6. Salvăm conversația.
  const webList = [...webSources.values()];
  tracker.meta.critic_ran = critique !== undefined;
  tracker.meta.iterations = tracker.events.filter((e) => e.stage === "answer").length;
  tracker.meta.tools_used = toolsUsed;
  const usage = tracker.summary();
  const { data: inserted, error: insertErr } = await supabase.from("messages").insert([
    { conversation_id: conversationId, role: "user", content: message, metadata: {} },
    {
      conversation_id: conversationId,
      role: "assistant",
      content: answer,
      metadata: { specialists, sources, critique, toolsUsed, webSources: webList, board, usage },
    },
  ]).select("id, role");
  if (insertErr) throw insertErr;
  const assistantId = (inserted ?? []).find((r) => r.role === "assistant")?.id ?? null;
  await tracker.persist(conversationId, assistantId as number | null);
  await supabase
    .from("conversations")
    .update({ updated_at: new Date().toISOString(), ...(isNew ? { title: route.title.slice(0, 80) } : {}) })
    .eq("id", conversationId);

  emit({ type: "done", webSources: webList, usage });
}
