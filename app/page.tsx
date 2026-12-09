"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { IconSend } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { Markdown } from "@/components/Markdown";
import { useIdentity } from "@/components/IdentityProvider";
import { OverviewPanel } from "@/components/OverviewPanel";
import { useBusiness } from "@/components/BusinessProvider";
import { newLive, type Live } from "@/components/LiveActivity";
import { STALE_AFTER_MS, applyLive } from "@/lib/live";
import { Shell } from "@/components/Shell";
import { useOverview } from "@/components/useOverview";
import { SPECIALIST_META, type ChatEvent, type Feedback, type ResearchMode, type SourceRef, type StoredMessage, type UsageSummary, type WebSourceRef } from "@/lib/types";

interface UiMessage {
  key: string;
  id?: number;
  feedback?: Feedback;
  role: "user" | "assistant";
  content: string;
  specialists?: string[];
  sources?: SourceRef[];
  webSources?: WebSourceRef[];
  usage?: UsageSummary;
  web?: boolean;
  webErrors?: string[];
  live?: Live;
  critique?: string;
  thinking?: string;
  activity?: string[];
  status?: string;
  streaming?: boolean;
  error?: string;
  notice?: string;
}

interface ConversationItem {
  id: string;
  title: string;
  updated_at: string;
  business_id: string | null;
}

// Întrebări de pornire. Nu conțin cifre inventate: modelul le-ar putea lua drept date reale.
const EXAMPLES = [
  { text: "Cum îmi împachetez serviciile (SEO, mentenanță, magazine online, CRM-uri) în pachete lunare cu preț fix?" },
  { text: "Cum găsesc clienți noi pentru mentenanță și SEO? Vreau un plan pentru următoarele 60 de zile." },
  { text: "Cât să cer pentru construirea unui magazin online și cum îi justific prețul clientului?" },
  { text: "Scrie-mi 3 scripturi de Reels de 30–45 de secunde care să-mi aducă clienți pentru mentenanță de site-uri." },
];

// Butoane rapide după un răspuns: continuă pe același subiect.
const FOLLOW_UPS = [
  { label: "Plan detaliat", prompt: "Transformă recomandarea de mai sus într-un plan detaliat pe săptămâni, cu sarcini, responsabil, cifre țintă și cum măsor progresul." },
  { label: "Script apel", prompt: "Scrie-mi scriptul de apel la rece pentru asta: deschidere, întrebări de calificare, răspunsuri la 3 obiecții probabile și închiderea cu următorul pas." },
  { label: "Scripturi video", prompt: "Fă din asta 3 scripturi video scurte (Reels/TikTok, 30–45 s), cu unghiuri diferite, pe vocea mea: hook spus și text pe ecran, corp pe secunde, un singur CTA și ce hook-uri să testez." },
  { label: "Email template", prompt: "Scrie o secvență de 3 emailuri (cold + 2 follow-up) pentru asta, scurte, personalizabile, cu subiecte și CTA clar." },
  { label: "Analiză concurență", prompt: "Fă o analiză de concurență pentru asta: cine sunt jucătorii relevanți, prețuri, poziționare, slăbiciuni și unghiul meu diferențiator. Caută pe web prețurile și ofertele actuale." },
  { label: "Verifică cifrele", prompt: "Verifică cifrele din planul de mai sus cu calculatoarele: unit economics, break-even și funnel-ul invers. Arată-mi ipotezele și scenariile pesimist/realist/optimist." },
];

// Culoarea etichetei după nivelul de încredere al sursei originale.
const EVIDENCE_STYLE: Record<string, string> = {
  A: "border-ok/40 text-ok",
  B: "border-fg/25 text-fg-soft",
  C: "border-warn/40 text-warn",
  D: "border-line text-muted",
};

// Un răspuns e „în lucru” cât timp serverul îl scrie; după limita de durată
// a funcției nu mai vine nimic, deci îl tratăm ca întrerupt.
function isRunning(m: StoredMessage): boolean {
  const started = m.metadata?.started_at ? Date.parse(m.metadata.started_at) : NaN;
  return m.role === "assistant" && m.metadata?.status === "running" && Number.isFinite(started) && Date.now() - started < STALE_AFTER_MS;
}

function toUi(m: StoredMessage): UiMessage {
  const status = m.metadata?.status;
  const running = isRunning(m);
  const live = m.metadata?.live;
  return {
    key: String(m.id),
    id: m.id,
    feedback: m.metadata?.feedback,
    role: m.role,
    content: m.content,
    specialists: m.metadata?.specialists,
    sources: m.metadata?.sources,
    webSources: m.metadata?.webSources,
    usage: m.metadata?.usage,
    web: m.metadata?.web,
    webErrors: m.metadata?.webErrors,
    critique: m.metadata?.critique,
    live: live && (running || status === "done" ? live : { ...live, phase: status === "error" ? "eroare" : "oprit" }),
    streaming: running,
    status: running ? (live?.status ?? "Lucrez…") : undefined,
    error: status === "error" ? (m.metadata?.error ?? "Răspunsul s-a oprit cu o eroare.") : undefined,
    notice:
      status === "stopped"
        ? "Oprit la cererea ta."
        : status === "running" && !running
          ? "Răspunsul a fost întrerupt (serverul are o limită de ~5 minute pe răspuns). Poți cere din nou."
          : undefined,
  };
}

// ID-ul răspunsului în lucru (ultimul mesaj), dacă există.
function runningId(rows: StoredMessage[]): number | null {
  const last = rows[rows.length - 1];
  return last && isRunning(last) ? last.id : null;
}

function ChatPage() {
  const router = useRouter();
  const params = useSearchParams();
  const conversationParam = params.get("c");
  const { overview, reload: reloadOverview } = useOverview();
  const { current: business, businesses, select: selectBusiness } = useBusiness();
  const businessId = business?.id ?? null;
  // Afacerea conversației deschise (poate diferi de cea aleasă, dacă e „Toate”).
  const [convBusiness, setConvBusiness] = useState<string | null>(null);

  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(conversationParam);
  const [messages, setMessages] = useState<UiMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [critic, setCritic] = useState(true);
  const [board, setBoard] = useState(false);
  const [research, setResearch] = useState<ResearchMode>("auto");
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  // Răspunsul care rulează acum pe server (pentru Stop) și urmărirea lui când
  // pagina nu mai primește streamul (reîncărcată, redeschisă, conexiune pierdută).
  const runningRef = useRef<number | null>(null);
  const [polling, setPolling] = useState<string | null>(null);
  const conversationRef = useRef<string | null>(conversationParam);
  // ID-ul conversației create chiar acum de stream: nu o reîncărcăm de pe server.
  const justCreated = useRef<string | null>(null);

  const loadConversations = useCallback(async () => {
    const res = await fetch(`/api/conversations${businessId ? `?business=${businessId}` : ""}`);
    if (res.ok) setConversations((await res.json()).conversations ?? []);
  }, [businessId]);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    setConversationId(conversationParam);
    conversationRef.current = conversationParam;
    if (conversationParam && justCreated.current === conversationParam) return;
    // Altă conversație: nu mai citim streamul celei vechi (răspunsul ei continuă pe server).
    abortRef.current?.abort();
    runningRef.current = null;
    setPolling(null);
    setBusy(false);
    if (!conversationParam) {
      setMessages([]);
      setConvBusiness(null);
      return;
    }
    (async () => {
      const res = await fetch(`/api/conversations/${conversationParam}`);
      if (!res.ok) return;
      const json = await res.json();
      const rows = json.messages as StoredMessage[];
      setMessages(rows.map(toUi));
      setConvBusiness(json.businessId ?? null);
      const id = runningId(rows);
      runningRef.current = id;
      setBusy(id !== null);
      setPolling(id !== null ? conversationParam : null);
    })();
  }, [conversationParam]);

  // Un răspuns rulează pe server fără stream deschis: îl citim din baza de date.
  useEffect(() => {
    if (!polling) return;
    let stop = false;
    const tick = async () => {
      const res = await fetch(`/api/conversations/${polling}`).catch(() => null);
      if (stop || !res?.ok) return;
      const rows = (await res.json()).messages as StoredMessage[];
      if (stop || conversationRef.current !== polling) return;
      setMessages(rows.map(toUi));
      if (runningId(rows) === null) {
        runningRef.current = null;
        setBusy(false);
        setPolling(null);
        loadConversations();
        reloadOverview();
      }
    };
    const timer = setInterval(tick, 2000);
    void tick();
    return () => {
      stop = true;
      clearInterval(timer);
    };
  }, [polling, loadConversations, reloadOverview]);

  // Schimbi afacerea: o conversație a altei afaceri se închide (sfaturile ei
  // au alt context). Pe „Toate afacerile” rămâne deschisă.
  const prevBusiness = useRef(businessId);
  useEffect(() => {
    if (prevBusiness.current === businessId) return;
    prevBusiness.current = businessId;
    if (businessId && conversationParam && convBusiness !== businessId) {
      justCreated.current = null;
      router.push("/");
    }
  }, [businessId, conversationParam, convBusiness, router]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || messages.length === 0) return;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 240;
    if (nearBottom) el.scrollTop = el.scrollHeight;
  }, [messages]);

  function updateLast(fn: (m: UiMessage) => UiMessage) {
    setMessages((prev) => {
      const copy = [...prev];
      copy[copy.length - 1] = fn(copy[copy.length - 1]);
      return copy;
    });
  }

  async function send(text: string) {
    const message = text.trim();
    if (!message || busy) return;
    setInput("");
    setBusy(true);
    const now = Date.now();
    setMessages((prev) => [
      ...prev,
      { key: `u${now}`, role: "user", content: message },
      { key: `a${now}`, role: "assistant", content: "", streaming: true, status: "Pornesc…", activity: [], live: newLive(critic) },
    ]);
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight }));

    const controller = new AbortController();
    abortRef.current = controller;
    let lostStream = false;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversationId, message, critic, board, research, businessId }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => ({ error: res.statusText }));
        throw new Error(err.error || "Eroare de rețea");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          handleEvent(JSON.parse(line) as ChatEvent);
        }
      }
    } catch (err) {
      if (controller.signal.aborted) {
        // Am plecat din conversație: răspunsul continuă pe server.
      } else if (runningRef.current !== null && conversationRef.current) {
        // Conexiunea s-a rupt (ecran stins, rețea), dar serverul lucrează în continuare.
        lostStream = true;
        setPolling(conversationRef.current);
      } else {
        updateLast((m) => ({ ...m, error: err instanceof Error ? err.message : String(err), live: m.live && { ...m.live, phase: "eroare" } }));
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      if (controller.signal.aborted || lostStream) return;
      runningRef.current = null;
      updateLast((m) => ({
        ...m,
        streaming: false,
        status: undefined,
        live: m.live && { ...m.live, phase: m.live.phase === "oprit" ? "oprit" : m.live.phase === "eroare" || m.error ? "eroare" : "gata", endedAt: m.live.endedAt ?? Date.now() },
      }));
      setBusy(false);
      loadConversations();
      reloadOverview();
    }
  }

  async function stop() {
    const id = runningRef.current;
    if (id === null) {
      abortRef.current?.abort();
      setBusy(false);
      return;
    }
    updateLast((m) => ({ ...m, status: "Opresc…" }));
    await fetch("/api/chat/cancel", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messageId: id }) }).catch(() => null);
  }

  function handleEvent(e: ChatEvent) {
    // Pașii („cine lucrează acum”) vin din același reductor ca pe server.
    updateLast((m) => (m.live ? { ...m, live: applyLive(m.live, e) } : m));
    switch (e.type) {
      case "start":
        runningRef.current = e.messageId;
        updateLast((m) => ({ ...m, id: e.messageId }));
        if (!conversationId) {
          justCreated.current = e.conversationId;
          conversationRef.current = e.conversationId;
          setConversationId(e.conversationId);
          setConvBusiness(businessId);
          router.replace(`/?c=${e.conversationId}`, { scroll: false });
        }
        break;
      case "status":
        updateLast((m) => ({ ...m, status: e.message }));
        break;
      case "meta":
        updateLast((m) => ({ ...m, specialists: e.specialists, web: e.web }));
        break;
      case "sources":
        updateLast((m) => ({ ...m, sources: e.sources }));
        break;
      case "thinking":
        updateLast((m) => ({ ...m, thinking: (m.thinking ?? "") + e.delta, status: "Gândesc…" }));
        break;
      case "text":
        updateLast((m) => ({ ...m, content: m.content + e.delta, status: undefined }));
        break;
      case "tool":
        updateLast((m) => ({ ...m, status: `${e.label}…`, activity: [...(m.activity ?? []), e.label] }));
        break;
      case "web_error":
        updateLast((m) => ({ ...m, webErrors: [...(m.webErrors ?? []), e.code] }));
        break;
      case "critic_start":
        updateLast((m) => ({ ...m, critique: "", status: "Avocatul diavolului verifică…" }));
        break;
      case "critic":
        updateLast((m) => ({ ...m, critique: (m.critique ?? "") + e.delta, status: undefined }));
        break;
      case "done":
        updateLast((m) => ({ ...m, webSources: e.webSources, usage: e.usage, webErrors: e.webErrors ?? m.webErrors }));
        break;
      case "error":
        updateLast((m) => ({ ...m, error: e.message }));
        break;
      case "stopped":
        updateLast((m) => ({ ...m, notice: "Oprit la cererea ta." }));
        break;
    }
  }

  function newChat() {
    justCreated.current = null;
    router.push("/");
  }

  async function deleteConversation(id: string) {
    if (!confirm("Ștergi conversația?")) return;
    await fetch(`/api/conversations/${id}`, { method: "DELETE" });
    if (id === conversationId) newChat();
    loadConversations();
  }

  async function resolveItem(id: string) {
    await fetch("/api/memories", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status: "inchis" }) });
    reloadOverview();
  }

  const sidebar = (
    <div className="flex flex-col gap-1">
      <button onClick={newChat} className="mb-2 rounded-xl border border-line px-3 py-2 text-left text-sm hover:border-fg/30 hover:bg-panel-2">
        + Conversație nouă
      </button>
      {conversations.length > 0 && <div className="mb-1 px-1 text-[11px] uppercase tracking-wider text-muted">Recente</div>}
      {conversations.map((c) => (
        <div key={c.id} className={`group flex items-center rounded-lg ${c.id === conversationId ? "bg-panel-2" : "hover:bg-panel-2/60"}`}>
          <button
            onClick={() => {
              justCreated.current = null;
              router.push(`/?c=${c.id}`);
            }}
            className="min-w-0 flex-1 truncate px-3 py-2 text-left text-sm text-fg-soft"
            title={c.title}
          >
            {c.title}
          </button>
          <button onClick={() => deleteConversation(c.id)} className="px-2 text-xs text-muted opacity-0 hover:text-err group-hover:opacity-100" aria-label="Șterge">
            ✕
          </button>
        </div>
      ))}
    </div>
  );

  const lastAssistant = [...messages].reverse().find((m) => m.role === "assistant");
  const empty = messages.length === 0;
  const label = (b?: { name: string; kind: string } | null) => (b ? `${b.name}${b.kind === "client" ? " (client)" : ""}` : null);
  const heroBusiness = conversationId ? label(businesses.find((b) => b.id === convBusiness)) : label(business);

  return (
    <Shell sidebar={sidebar} aside={<OverviewPanel overview={overview} onResolve={resolveItem} onAsk={send} live={lastAssistant?.live} />}>
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
        <Hero big={empty} model={overview?.model} business={heroBusiness} onClearBusiness={business ? () => selectBusiness(null) : undefined} />
        <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6 pb-8">
          {empty && <Examples onPick={(t) => send(t)} />}
          {messages.map((m) =>
            m.role === "user" ? (
              <UserBubble key={m.key} text={m.content} />
            ) : (
              <AssistantMessage key={m.key} m={m} showFollowUps={m === lastAssistant && !m.streaming && !busy && Boolean(m.content)} onFollowUp={send} />
            ),
          )}
        </div>
      </div>

      <div className="px-6 pb-5 pt-2">
        <div className="mx-auto max-w-3xl">
          <div className="mb-2 flex flex-wrap items-center gap-1 text-xs">
            <WebSwitch value={research} onChange={setResearch} />
            <Toggle
              on={board}
              onClick={() => setBoard(!board)}
              label="Board meeting"
              hint="Fiecare expert ales își spune poziția separat, cu dezacorduri, apoi Master Advisor face sinteza. Răspuns mai lung și mai scump."
            />
            <Toggle
              on={critic}
              onClick={() => setCritic(!critic)}
              label="Avocatul diavolului"
              hint="După răspuns, un al doilea pas caută ipotezele fragile, riscurile și alternativa ignorată."
            />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2 rounded-2xl border border-line bg-panel p-2 pl-4 shadow-sm transition focus-within:border-fg/30"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={Math.min(8, Math.max(1, input.split("\n").length))}
              placeholder="Scrie întrebarea ta…"
              title="Enter trimite, Shift+Enter rând nou"
              className="max-h-60 min-h-[40px] flex-1 resize-none bg-transparent py-2.5 text-sm outline-none placeholder:text-muted"
            />
            {busy ? (
              <button type="button" onClick={() => void stop()} className="h-10 shrink-0 rounded-xl border border-line px-4 text-sm hover:bg-panel-2">
                Stop
              </button>
            ) : (
              <button type="submit" disabled={!input.trim()} className="btn-primary grid h-10 w-10 shrink-0 place-items-center rounded-xl" aria-label="Trimite">
                <IconSend />
              </button>
            )}
          </form>
        </div>
      </div>
    </Shell>
  );
}

function Hero({ big, model, business, onClearBusiness }: { big: boolean; model?: string; business: string | null; onClearBusiness?: () => void }) {
  const { userName } = useIdentity();
  const first = userName.split(/[\s-]+/)[0];
  const chip = business && (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs text-fg-soft">
      Lucrăm pe <b className="font-medium text-fg">{business}</b>
      {onClearBusiness && (
        <button onClick={onClearBusiness} className="text-muted hover:text-fg" title="Înapoi la toate afacerile" aria-label="Toate afacerile">
          ✕
        </button>
      )}
    </span>
  );
  if (!big) return <div className="mx-auto flex max-w-3xl items-center gap-2 px-6 pb-2 pt-5">{chip}</div>;
  return (
    <div className="mx-auto max-w-3xl px-6 pb-10 pt-16 sm:pt-24">
      <Logo size={36} />
      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">{first ? `Bună, ${first}.` : "Bună."}</h1>
      <p className="mt-2 text-lg text-muted">Cu ce te ajut azi?</p>
      <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-muted">
        {chip}
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-ok" />
          Online{model ? ` · ${model}` : ""}
        </span>
      </div>
    </div>
  );
}

// Comutator: eticheta, apoi un switch cu starea scrisă lângă (nu doar culoarea).
function Toggle({ on, onClick, label, hint }: { on: boolean; onClick: () => void; label: string; hint: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={hint}
      aria-pressed={on}
      className={`inline-flex items-center gap-2 rounded-lg px-2 py-1 transition hover:bg-panel-2 ${on ? "text-fg" : "text-muted"}`}
    >
      <span className={`relative h-4 w-7 rounded-full transition ${on ? "bg-accent" : "bg-line"}`}>
        <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-panel shadow transition-all ${on ? "left-3.5" : "left-0.5"}`} />
      </span>
      {label}
    </button>
  );
}

const WEB_MODES: { value: ResearchMode; label: string; hint: string }[] = [
  { value: "auto", label: "Auto", hint: "Caută pe web doar când întrebarea are nevoie de date actuale (prețuri, concurenți, știri) sau când scrii „caută pe web”." },
  { value: "on", label: "Pornit", hint: "Caută pe web la fiecare întrebare." },
  { value: "off", label: "Oprit", hint: "Doar biblioteca, memoria și calculele." },
];

function WebSwitch({ value, onChange }: { value: ResearchMode; onChange: (v: ResearchMode) => void }) {
  return (
    <div className="inline-flex items-center gap-2 px-2 text-muted" role="radiogroup" aria-label="Căutare web">
      Web
      <div className="inline-flex rounded-lg bg-panel-2 p-0.5">
        {WEB_MODES.map((m) => (
          <button
            key={m.value}
            type="button"
            role="radio"
            aria-checked={value === m.value}
            title={m.hint}
            onClick={() => onChange(m.value)}
            className={`rounded-md px-2 py-0.5 text-[11px] transition ${value === m.value ? "bg-panel font-medium text-fg shadow-sm" : "hover:text-fg"}`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Examples({ onPick }: { onPick: (t: string) => void }) {
  return (
    <div className="pb-6">
      <div className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">Începe de aici</div>
      <div className="grid gap-3 sm:grid-cols-2">
        {EXAMPLES.map((e) => (
          <button
            key={e.text}
            onClick={() => onPick(e.text)}
            className="rounded-xl border border-line bg-panel p-4 text-left text-sm leading-relaxed text-fg-soft transition hover:border-fg/25 hover:text-fg"
          >
            {e.text}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted">
        Șase experți (vânzări, marketing, strategie, e-commerce, finanțe, psihologie și negociere) lucrează pe biblioteca ta și pe memoria afacerilor tale. Îți spun și când o idee nu
        stă în picioare.
      </p>
    </div>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl bg-panel-2 px-4 py-3 text-sm leading-relaxed text-fg">{text}</div>
    </div>
  );
}

function AssistantMessage({ m, showFollowUps, onFollowUp }: { m: UiMessage; showFollowUps: boolean; onFollowUp: (t: string) => void }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-panel text-fg">
        <Logo size={15} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
            <span className="font-medium text-fg">ElectroMind</span>
            {m.specialists?.map((s) => (
              <span key={s} className="rounded-md bg-panel-2 px-1.5 py-0.5">
                {SPECIALIST_META[s]?.name ?? s}
              </span>
            ))}
          </div>

          {m.thinking && (
            <details className="rounded-lg border border-line/70 bg-panel-2 px-3 py-2 text-xs text-muted">
              <summary className="cursor-pointer select-none">Raționament</summary>
              <div className="mt-2 whitespace-pre-wrap">{m.thinking}</div>
            </details>
          )}

          {m.activity && m.activity.length > 0 && (
            <div className="flex flex-wrap gap-1.5 text-[11px] text-muted">
              {m.activity.map((a, i) => (
                <span key={i} className="rounded-md border border-line px-2 py-0.5">
                  {a}
                </span>
              ))}
            </div>
          )}

          {m.content && <Markdown>{m.content}</Markdown>}

          {m.streaming && m.status && (
            <div className="flex items-center gap-2 text-sm text-muted">
              <span className="dot-pulse text-fg">
                <span>●</span>
                <span>●</span>
                <span>●</span>
              </span>
              {m.status}
            </div>
          )}

          {m.critique !== undefined && m.critique !== "" && (
            <div className="rounded-xl border border-line bg-panel p-5">
              <div className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">Avocatul diavolului</div>
              <Markdown>{m.critique}</Markdown>
            </div>
          )}

          {m.error && <div className="rounded-lg border border-err/40 bg-err/10 px-3 py-2 text-sm text-err">{m.error}</div>}
          {m.notice && <div className="rounded-lg border border-line bg-panel-2 px-3 py-2 text-xs text-muted">{m.notice}</div>}

          {showFollowUps && (
            <div className="flex flex-wrap gap-2">
              {FOLLOW_UPS.map((f) => (
                <button key={f.label} onClick={() => onFollowUp(f.prompt)} className="rounded-full border border-line px-3 py-1.5 text-xs text-fg-soft transition hover:border-fg/30 hover:text-fg">
                  {f.label}
                </button>
              ))}
            </div>
          )}

          {!m.streaming && m.webErrors && m.webErrors.length > 0 && (
            <div className="rounded-lg border border-warn/40 bg-warn/10 px-3 py-2 text-xs text-warn">
              Căutarea web a eșuat ({[...new Set(m.webErrors)].join(", ")}). Ce e mai sus vine din bibliotecă, memorie și cunoștințe generale.
            </div>
          )}

          {m.usage && !m.streaming && <UsageLine usage={m.usage} web={m.web} />}

          {!m.streaming && m.id !== undefined && m.content && <FeedbackBar id={m.id} initial={m.feedback} />}

          {((m.sources && m.sources.length > 0) || (m.webSources && m.webSources.length > 0)) && !m.streaming && (
            <details className="text-xs text-muted">
              <summary className="cursor-pointer select-none">
                Surse: {m.sources?.length ?? 0} din bibliotecă{m.webSources && m.webSources.length > 0 ? `, ${m.webSources.length} de pe web` : ""}
              </summary>
              <ul className="mt-2 flex flex-col gap-2">
                {m.sources?.map((s, i) => (
                  <li key={i} className="rounded-lg border border-line bg-panel p-3">
                    <div className="text-fg-soft">
                      {s.layer === "expert" ? "Modul expert · " : ""}
                      {s.title}
                      {s.heading ? ` — ${s.heading}` : ""}
                    </div>
                    <div className="mt-1 line-clamp-2">{s.excerpt}</div>
                    {s.citations && s.citations.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {s.citations.map((c) => (
                          <a
                            key={c.key}
                            href={c.url ?? undefined}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`${c.title} — nivel ${c.evidence}${c.status !== "ok" ? ` (${c.status})` : ""}`}
                            className={`rounded-md border px-1.5 py-0.5 text-[11px] ${EVIDENCE_STYLE[c.evidence] ?? "border-line"} ${c.status === "retras" ? "line-through decoration-err/70" : ""}`}
                          >
                            {c.status === "contestat" ? "⚠ " : ""}
                            {c.evidence} · {c.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
                {m.webSources?.map((w) => (
                  <li key={w.url}>
                    <a href={w.url} target="_blank" rel="noopener noreferrer" className="text-fg-soft underline decoration-line underline-offset-2 hover:text-fg">
                      {w.title || w.url}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense>
      <ChatPage />
    </Suspense>
  );
}

function fmtTokens(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n);
}

const STAGE_LABEL: Record<string, string> = { router: "rutare", answer: "răspuns", critic: "critic", other: "altele" };

function usd(n: number): string {
  return "$" + n.toFixed(3);
}

// Costul real al răspunsului, din tokenii raportați de API.
function UsageLine({ usage, web }: { usage: UsageSummary; web?: boolean }) {
  const input = usage.input_tokens + usage.cache_read_tokens + usage.cache_write_tokens;
  const stages = Object.entries(usage.by_stage)
    .map(([k, v]) => `${STAGE_LABEL[k] ?? k} ${usd(v.usd)}${v.calls > 1 ? ` (${v.calls} pași)` : ""}`)
    .join(" · ");
  return (
    <div className="text-[11px] text-muted/80" title={`Modele: ${usage.models.join(", ")}`}>
      Cost ≈ {usd(usage.total_usd)} · {fmtTokens(input)} intrare / {fmtTokens(usage.output_tokens)} ieșire
      {usage.web_searches > 0 ? ` · ${usage.web_searches} căutări web` : web ? " · web pornit, nicio căutare făcută" : ""} · {stages}
    </div>
  );
}

// Nota pe răspuns: 👍 / 👎 și un comentariu scurt. Intră în evaluarea calității.
function FeedbackBar({ id, initial }: { id: number; initial?: Feedback }) {
  const [fb, setFb] = useState<Feedback | undefined>(initial);
  const [saving, setSaving] = useState(false);

  async function save(next: { rating: 1 | -1 | null; comment?: string }) {
    setSaving(true);
    const res = await fetch(`/api/messages/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(next) }).catch(() => null);
    setSaving(false);
    if (!res?.ok) return alert("Nu am putut salva nota.");
    setFb((await res.json()).feedback ?? undefined);
  }

  function rate(r: 1 | -1) {
    const rating = fb?.rating === r ? null : r;
    void save({ rating, comment: fb?.comment });
  }

  function comment() {
    const text = window.prompt("Ce a fost bine sau rău la acest răspuns? (ex. prea general, cifră greșită, script bun)", fb?.comment ?? "");
    if (text === null) return;
    void save({ rating: fb?.rating ?? null, comment: text });
  }

  const btn = (active: boolean) =>
    `rounded-md border px-2 py-1 text-xs transition ${active ? "border-fg/30 bg-fg/10 text-fg" : "border-line text-muted hover:text-fg"}`;
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
      <span>Cum a fost răspunsul?</span>
      <button disabled={saving} onClick={() => rate(1)} className={btn(fb?.rating === 1)} aria-label="Răspuns bun">
        👍
      </button>
      <button disabled={saving} onClick={() => rate(-1)} className={btn(fb?.rating === -1)} aria-label="Răspuns slab">
        👎
      </button>
      <button disabled={saving} onClick={comment} className={btn(Boolean(fb?.comment))}>
        {fb?.comment ? "Comentariu ✓" : "Comentariu"}
      </button>
      {fb?.comment && <span className="min-w-0 flex-1 truncate italic">„{fb.comment}”</span>}
    </div>
  );
}
