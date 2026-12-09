import { Anthropic, anthropic } from "@/lib/anthropic";
import { config } from "@/lib/config";
import { ADVISOR_SYSTEM_PROMPT, BOARD_MEETING_INSTRUCTION, CRITIC_SYSTEM_PROMPT } from "@/lib/prompts";
import { formatLibrary, formatMemory, loadCoreMemory, searchLibrary, searchMemories, type MemoryItem } from "@/lib/retrieval";
import { routeMessage } from "@/lib/router";
import { SPECIALISTS, isSpecialistId, type SpecialistId } from "@/lib/specialists";
import { db } from "@/lib/supabase";
import { businessDirective, getBusiness, listBusinesses } from "@/lib/businesses";
import { TOOL_LABELS, WEB_FETCH_TOOL, WEB_SEARCH_TOOL, clientTools, runTool } from "@/lib/tools";
import { shortCitation } from "@/lib/sources";
import { UsageTracker } from "@/lib/usage";
import { ChatProgress } from "@/lib/chat-progress";
import { STALE_AFTER_MS } from "@/lib/live";
import { after } from "next/server";
import { accessResponse, canAccessConversation, getWorkspace, guestSpend, scopeFor, type Scope } from "@/lib/workspace";
import type { Business, ChatEvent, ChatRequest, SourceRef, WebSourceRef } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 300;

const MAX_ITERATIONS = 10;
const HISTORY_LIMIT = 20;
const FALLBACK_BETA = "server-side-fallback-2026-07-01";
// „caută pe web / internet”, „verifică online” etc.: utilizatorul cere explicit căutarea.
const HAS_LINK = /https?:\/\/\S+|\bwww\.\S+/i;
const ASKS_FOR_WEB = /(^|[^a-zăâîșț])(caut[aă]|cauti|verific[aă]|vezi)[^.?!\n]{0,30}\b(web|internet|online|google)\b/i;

type BetaMessageParam = Anthropic.Beta.BetaMessageParam;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as ChatRequest | null;
  const message = body?.message?.trim();
  if (!message) return Response.json({ error: "Mesaj gol" }, { status: 400 });
  if (message.length > 30000) return Response.json({ error: "Mesaj prea lung" }, { status: 400 });

  const supabase = db();
  let conversationId = body?.conversationId ?? null;
  let isNew = false;
  let business: Business | null = null;
  let scope: Scope;
  try {
    const ws = await getWorkspace();
    if (ws.guest) {
      // Contul de test are o limită de cost, ca testarea să nu consume creditele fără control.
      const { spent, budget } = await guestSpend(ws);
      if (spent >= budget) {
        return Response.json({ error: `Contul de test a atins limita de ${budget} $. Cere-i proprietarului să o mărească.` }, { status: 402 });
      }
      if (conversationId && !(await canAccessConversation(ws, conversationId))) {
        return Response.json({ error: "Conversația nu există" }, { status: 404 });
      }
    }
    if (!conversationId) {
      // Conversație nouă: aparține afacerii alese acum în aplicație (sau niciuneia).
      // Un cont de test lucrează mereu în spațiul lui.
      business = ws.guest ? ws.home : await getBusiness(body?.businessId);
      const { data, error } = await supabase.from("conversations").insert({ business_id: business?.id ?? null }).select("id").single();
      if (error) throw new Error(error.message);
      conversationId = data.id as string;
      isNew = true;
    } else {
      // Conversație existentă: afacerea ei rămâne cea de la început.
      const { data, error } = await supabase.from("conversations").select("business_id").eq("id", conversationId).maybeSingle();
      if (error) throw new Error(error.message);
      if (!data) return Response.json({ error: "Conversația nu există" }, { status: 404 });
      business = await getBusiness(data.business_id as string | null);
    }
    scope = scopeFor(ws, business?.id ?? null);
  } catch (err) {
    const denied = accessResponse(err);
    if (denied) return denied;
    return Response.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }

  const { data: historyRows, error: histErr } = await supabase
    .from("messages")
    .select("role, content, metadata")
    .eq("conversation_id", conversationId)
    .order("id", { ascending: false })
    .limit(HISTORY_LIMIT);
  if (histErr) return Response.json({ error: histErr.message }, { status: 500 });
  const rows = (historyRows ?? []).reverse() as HistoryRow[];
  // Un singur răspuns în lucru pe conversație.
  const running = rows.find((m) => m.metadata?.status === "running" && !isStale(m.metadata?.started_at));
  if (running) return Response.json({ error: "Un răspuns e încă în lucru în această conversație. Așteaptă-l sau oprește-l." }, { status: 409 });
  // Răspunsurile neterminate (oprite de platformă) nu intră în context.
  const history = rows.filter((m) => !(m.role === "assistant" && (m.metadata?.status === "running" || !m.content.trim())));

  // Mesajul utilizatorului și un rând pentru răspuns se salvează de la început:
  // dacă pagina se închide, răspunsul continuă pe server și se completează aici.
  const { data: inserted, error: insertErr } = await supabase
    .from("messages")
    .insert([
      { conversation_id: conversationId, role: "user", content: message, metadata: {} },
      { conversation_id: conversationId, role: "assistant", content: "", metadata: { status: "running", started_at: new Date().toISOString() } },
    ])
    .select("id, role");
  if (insertErr) return Response.json({ error: insertErr.message }, { status: 500 });
  const assistantId = (inserted ?? []).find((r) => r.role === "assistant")?.id as number;

  // Ce trimitem paginii cât timp e deschisă. Dacă se închide, lucrul continuă.
  const encoder = new TextEncoder();
  const pipe: { client: ReadableStreamDefaultController<Uint8Array> | null } = { client: null };
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      pipe.client = controller;
    },
    cancel() {
      pipe.client = null;
    },
  });
  const toClient = (event: ChatEvent) => {
    try {
      pipe.client?.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
    } catch {
      pipe.client = null;
    }
  };

  const abort = new AbortController();
  const progress = new ChatProgress(assistantId, body!.critic !== false, abort);
  const tracker = new UsageTracker();
  const emit = (event: ChatEvent) => {
    progress.apply(event);
    toClient(event);
  };

  const job = (async () => {
    progress.start();
    emit({ type: "start", conversationId: conversationId!, messageId: assistantId });
    try {
      await handleChat({ message, body: body!, conversationId: conversationId!, isNew, business, scope, history, emit, signal: abort.signal, tracker, progress });
    } catch (err) {
      const stopped = abort.signal.aborted;
      if (!stopped) console.error(err);
      const errorMessage = stopped ? undefined : describeError(err);
      emit(stopped ? { type: "stopped" } : { type: "error", message: errorMessage! });
      try {
        tracker.meta.stopped = stopped;
        await progress.finish(stopped ? "stopped" : "error", { specialists: tracker.meta.specialists, usage: tracker.summary(), error: errorMessage });
        // Și un răspuns întrerupt a costat: costul se păstrează.
        await tracker.persist(conversationId!, assistantId);
        await supabase.from("conversations").update({ updated_at: new Date().toISOString() }).eq("id", conversationId!);
      } catch (saveErr) {
        console.error("Nu am putut salva răspunsul întrerupt:", saveErr);
      }
    } finally {
      try {
        pipe.client?.close();
      } catch {
        // pagina s-a închis deja
      }
      pipe.client = null;
    }
  })();
  // Ține funcția în viață până termină răspunsul (în limita maxDuration),
  // chiar dacă pagina s-a închis între timp.
  after(() => job);

  return new Response(stream, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-cache, no-transform" },
  });
}

interface HistoryRow {
  role: string;
  content: string;
  metadata: { status?: string; started_at?: string; critique?: unknown } | null;
}

function isStale(startedAt: string | undefined): boolean {
  return !startedAt || Date.now() - Date.parse(startedAt) > STALE_AFTER_MS;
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
  business: Business | null;
  scope: Scope;
  history: HistoryRow[];
  emit: (e: ChatEvent) => void;
  signal: AbortSignal;
  tracker: UsageTracker;
  progress: ChatProgress;
}

async function handleChat({ message, body, conversationId, isNew, business, scope, history, emit, signal, tracker, progress }: HandleArgs) {
  const supabase = db();
  const client = anthropic();

  // 1. Rutare: ce experți și ce căutăm.
  emit({ type: "status", message: "Analizez întrebarea…" });
  const recentContext = history
    .slice(-4)
    .map((m) => `${m.role === "user" ? "Utilizator" : "Advisor"}: ${m.content.slice(0, 800)}`)
    .join("\n");
  const route = await routeMessage(message, recentContext, tracker, signal);
  const manual = (body.specialists ?? []).filter(isSpecialistId);
  const specialists: SpecialistId[] = manual.length > 0 ? manual : route.specialists;
  const board = Boolean(body.board);
  // Web pornit: la cererea explicită (comutator sau „caută pe web” în mesaj) sau când routerul cere date actuale.
  const webForced = body.research === "on" || (body.research !== "off" && ASKS_FOR_WEB.test(message));
  const useWeb = webForced || (body.research !== "off" && route.needs_web);

  const effort = route.complexity === "complex" || board ? "high" : "medium";
  tracker.meta = {
    specialists,
    lead: specialists[0],
    complexity: route.complexity,
    effort,
    board,
    web: useWeb,
    web_forced: webForced,
    business: business?.slug ?? null,
    critic_requested: body.critic !== false,
  };
  emit({ type: "meta", conversationId, specialists, title: isNew ? route.title : undefined, web: useWeb, business: business?.name ?? null });
  // Titlul se pune de acum, ca lista de conversații să-l arate și dacă pagina se închide.
  if (isNew) await supabase.from("conversations").update({ title: route.title.slice(0, 80) }).eq("id", conversationId);

  // 2. RAG: bibliotecă + memorie, în paralel.
  emit({ type: "status", message: "Caut în bibliotecă și în memorie…" });
  const businessId = business?.id ?? null;
  const [chunks, coreMemory, relatedMemory, businesses] = await Promise.all([
    searchLibrary(route.search_queries, board ? null : specialists, 10),
    loadCoreMemory(scope),
    searchMemories(route.search_queries, 6, scope),
    listBusinesses(),
  ]);
  const businessNames = new Map(businesses.map((b) => [b.id, b.kind === "client" ? `client: ${b.name}` : `proiect propriu: ${b.name}`]));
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
  emit({ type: "sources", sources, memories: memoryMap.size });

  // 3. Construim conversația. Contextul variabil intră în mesajul curent,
  //    promptul de sistem rămâne stabil (cache).
  const messages: BetaMessageParam[] = [];
  for (const m of history) {
    const critique = typeof m.metadata?.critique === "string" && m.metadata.critique ? `\n\n---\n**Avocatul diavolului:**\n${m.metadata.critique}` : "";
    const role = m.role === "user" ? "user" : "assistant";
    const content = (m.content || "(gol)") + critique;
    // Un răspuns lipsă (oprit) lasă două mesaje la rând de la utilizator: le unim.
    const prev = messages[messages.length - 1];
    if (prev && prev.role === role && typeof prev.content === "string") prev.content += `\n\n${content}`;
    else messages.push({ role, content });
  }
  // Mesajul curent e de la utilizator: istoricul trebuie să se termine cu asistentul.
  if (messages[messages.length - 1]?.role === "user") {
    const last = messages.pop()!;
    messages.push({ role: "user", content: `${last.content as string}\n\n(Răspunsul la mesajul de mai sus a fost întrerupt.)` }, { role: "assistant", content: "(Răspuns întrerupt.)" });
  }
  const lead = specialists.map((id) => `${SPECIALISTS[id].name} (${id})`).join(", ");
  const directive = [
    `Experți implicați: ${lead}. Primul conduce răspunsul.`,
    business ? businessDirective(business) : "",
    board ? BOARD_MEETING_INSTRUCTION : "",
    webForced
      ? "Utilizatorul a cerut căutare web pentru această întrebare: caută pe web ÎNAINTE de a răspunde (concurenți, prețuri, cifre de piață, date recente) și citează linkurile. Biblioteca și memoria nu înlocuiesc căutarea. Dacă o căutare eșuează, spune exact ce eroare a apărut; nu inventa o limită."
      : useWeb
        ? "Căutarea web e activă pentru această întrebare, pentru că are nevoie de date actuale: pentru prețuri, concurenți, cifre de piață și orice fapt recent caută pe web în loc să te bazezi pe bibliotecă sau pe cunoștințe generale, și citează linkurile."
        : "",
    `Data de azi: ${new Date().toISOString().slice(0, 10)}.`,
  ]
    .filter(Boolean)
    .join("\n");
  messages.push({
    role: "user",
    content: `${formatMemory([...memoryMap.values()], businessNames)}\n\n${formatLibrary(chunks)}\n\n<instructiuni_runda>\n${directive}\n</instructiuni_runda>\n\n<intrebare>\n${message}\n</intrebare>`,
  });

  // Citirea linkurilor: când există un link în conversație sau căutarea web e pornită.
  const hasLink = HAS_LINK.test(message) || history.some((m) => m.role === "user" && HAS_LINK.test(m.content));
  const useFetch = body.research !== "off" && (hasLink || useWeb);
  const tools: Anthropic.Beta.BetaToolUnion[] = [
    ...clientTools(),
    ...(useWeb ? [WEB_SEARCH_TOOL] : []),
    ...(useFetch ? [WEB_FETCH_TOOL] : []),
  ];

  // 4. Bucla agentică: Claude răspunde, apelează unelte, continuă.
  emit({ type: "status", message: specialists.length > 1 || board ? "Board-ul analizează…" : `${SPECIALISTS[specialists[0]].name} lucrează…` });
  let answer = "";
  const toolsUsed: string[] = [];
  const webSources = new Map<string, WebSourceRef>();
  const webErrors: string[] = [];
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
      if (block.type === "web_fetch_tool_result") {
        if (block.content.type === "web_fetch_result") {
          const title = block.content.content.title ?? block.content.url;
          webSources.set(block.content.url, { url: block.content.url, title });
        } else {
          console.warn("web_fetch error:", block.content.error_code);
        }
      }
      if (block.type === "web_search_tool_result") {
        if (Array.isArray(block.content)) {
          for (const r of block.content) {
            if (r.type === "web_search_result") webSources.set(r.url, { url: r.url, title: r.title });
          }
        } else {
          // Eșecurile căutării nu ridică excepții: vin ca obiect cu error_code.
          const code = (block.content as { error_code?: string }).error_code ?? "necunoscut";
          webErrors.push(code);
          console.warn("web_search error:", code);
          emit({ type: "web_error", code });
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
      const result = await runTool(use.name, use.input, { businessId, strict: scope.strict });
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
            content: `${formatMemory([...memoryMap.values()], businessNames)}\n\n<intrebare>\n${message}\n</intrebare>\n\n<raspuns_board>\n${answer}\n</raspuns_board>`,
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
  if (webErrors.length > 0) tracker.meta.web_errors = webErrors;
  const usage = tracker.summary();
  emit({ type: "done", webSources: webList, usage, webErrors });
  progress.content = answer;
  await progress.finish("done", { specialists, sources, critique, toolsUsed, webSources: webList, board, usage, web: useWeb, webErrors });
  await tracker.persist(conversationId, progress.messageId);
  await supabase.from("conversations").update({ updated_at: new Date().toISOString() }).eq("id", conversationId);
}
