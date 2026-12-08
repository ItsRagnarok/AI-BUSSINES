"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Markdown } from "@/components/Markdown";
import { Shell } from "@/components/Shell";
import { SPECIALIST_META, type ChatEvent, type ResearchMode, type SourceRef, type StoredMessage, type WebSourceRef } from "@/lib/types";

interface UiMessage {
  key: string;
  role: "user" | "assistant";
  content: string;
  specialists?: string[];
  sources?: SourceRef[];
  webSources?: WebSourceRef[];
  critique?: string;
  thinking?: string;
  activity?: string[];
  status?: string;
  streaming?: boolean;
  error?: string;
}

interface ConversationItem {
  id: string;
  title: string;
  updated_at: string;
}

const EXAMPLES = [
  "Vreau să vând un SaaS la 599 lei/lună către firme de electricieni. Cum obțin primii 20 de clienți?",
  "Am un magazin online cu AOV 180 lei și marjă 35%. Ce ROAS îmi trebuie ca să fiu pe profit?",
  "Un client îmi spune „e prea scump”. Cum negociez fără să las din preț?",
  "Evaluează-mi ideea: abonament lunar de mentenanță pentru instalații electrice la firme.",
];

function toUi(m: StoredMessage): UiMessage {
  return {
    key: String(m.id),
    role: m.role,
    content: m.content,
    specialists: m.metadata?.specialists,
    sources: m.metadata?.sources,
    webSources: m.metadata?.webSources,
    critique: m.metadata?.critique,
  };
}

function ChatPage() {
  const router = useRouter();
  const params = useSearchParams();
  const conversationParam = params.get("c");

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
  // ID-ul conversației create chiar acum de stream: nu o reîncărcăm de pe server.
  const justCreated = useRef<string | null>(null);

  const loadConversations = useCallback(async () => {
    const res = await fetch("/api/conversations");
    if (res.ok) setConversations((await res.json()).conversations ?? []);
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    setConversationId(conversationParam);
    if (!conversationParam) {
      setMessages([]);
      return;
    }
    if (justCreated.current === conversationParam) return;
    (async () => {
      const res = await fetch(`/api/conversations/${conversationParam}`);
      if (res.ok) setMessages(((await res.json()).messages as StoredMessage[]).map(toUi));
    })();
  }, [conversationParam]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 200;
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
      { key: `a${now}`, role: "assistant", content: "", streaming: true, status: "Pornesc…", activity: [] },
    ]);

    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversationId, message, critic, board, research }),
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
      if (!(err instanceof DOMException && err.name === "AbortError")) {
        updateLast((m) => ({ ...m, error: err instanceof Error ? err.message : String(err) }));
      }
    } finally {
      updateLast((m) => ({ ...m, streaming: false, status: undefined }));
      setBusy(false);
      abortRef.current = null;
      loadConversations();
    }
  }

  function handleEvent(e: ChatEvent) {
    switch (e.type) {
      case "status":
        updateLast((m) => ({ ...m, status: e.message }));
        break;
      case "meta":
        updateLast((m) => ({ ...m, specialists: e.specialists }));
        if (!conversationId) {
          justCreated.current = e.conversationId;
          setConversationId(e.conversationId);
          router.replace(`/?c=${e.conversationId}`, { scroll: false });
        }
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
      case "tool_result":
        break;
      case "critic_start":
        updateLast((m) => ({ ...m, critique: "", status: "Avocatul diavolului verifică…" }));
        break;
      case "critic":
        updateLast((m) => ({ ...m, critique: (m.critique ?? "") + e.delta, status: undefined }));
        break;
      case "done":
        updateLast((m) => ({ ...m, webSources: e.webSources }));
        break;
      case "error":
        updateLast((m) => ({ ...m, error: e.message }));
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

  const sidebar = (
    <div className="flex flex-col gap-1">
      <button onClick={newChat} className="mb-2 rounded-lg border border-line px-3 py-2 text-left text-sm hover:bg-panel-2">
        + Conversație nouă
      </button>
      {conversations.map((c) => (
        <div key={c.id} className={`group flex items-center rounded-lg ${c.id === conversationId ? "bg-panel-2" : "hover:bg-panel-2/60"}`}>
          <button
            onClick={() => {
              justCreated.current = null;
              router.push(`/?c=${c.id}`);
            }}
            className="min-w-0 flex-1 truncate px-3 py-2 text-left text-sm text-[#cfd7e6]"
            title={c.title}
          >
            {c.title}
          </button>
          <button onClick={() => deleteConversation(c.id)} className="px-2 text-xs text-muted opacity-0 hover:text-red-400 group-hover:opacity-100" aria-label="Șterge">
            ✕
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <Shell sidebar={sidebar}>
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
          {messages.length === 0 && <Welcome onPick={(t) => send(t)} />}
          {messages.map((m) => (m.role === "user" ? <UserBubble key={m.key} text={m.content} /> : <AssistantMessage key={m.key} m={m} />))}
        </div>
      </div>

      <div className="border-t border-line bg-ink/90 px-4 py-3">
        <div className="mx-auto max-w-3xl">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
            <Toggle on={critic} onClick={() => setCritic(!critic)} label="😈 Avocatul diavolului" />
            <Toggle on={board} onClick={() => setBoard(!board)} label="🏛️ Board meeting" />
            <select
              value={research}
              onChange={(e) => setResearch(e.target.value as ResearchMode)}
              className="rounded-full border border-line bg-panel px-3 py-1 text-muted"
              title="Căutare pe internet"
            >
              <option value="auto">🌐 Web: automat</option>
              <option value="on">🌐 Web: mereu</option>
              <option value="off">🌐 Web: oprit</option>
            </select>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2"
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
              placeholder="Descrie situația, ideea sau decizia…"
              title="Enter trimite, Shift+Enter rând nou"
              className="min-h-[44px] flex-1 resize-none rounded-xl border border-line bg-panel px-4 py-3 text-sm outline-none focus:border-accent-2"
            />
            {busy ? (
              <button type="button" onClick={() => abortRef.current?.abort()} className="h-11 rounded-xl border border-line px-4 text-sm">
                Stop
              </button>
            ) : (
              <button type="submit" disabled={!input.trim()} className="h-11 rounded-xl bg-accent px-5 text-sm font-semibold text-ink disabled:opacity-40">
                Trimite
              </button>
            )}
          </form>
        </div>
      </div>
    </Shell>
  );
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1 transition ${on ? "border-accent/60 bg-accent/15 text-accent" : "border-line text-muted hover:text-white"}`}
    >
      {label}
    </button>
  );
}

function Welcome({ onPick }: { onPick: (t: string) => void }) {
  return (
    <div className="py-10">
      <h1 className="text-2xl font-semibold">Cu ce te ajut azi?</h1>
      <p className="mt-2 text-sm text-muted">
        Șase experți (vânzări, marketing, strategie, e-commerce, finanțe, psihologie & negociere) lucrează pe biblioteca ta și pe memoria afacerilor tale.
        Îți spun și când o idee nu stă în picioare.
      </p>
      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        {EXAMPLES.map((e) => (
          <button key={e} onClick={() => onPick(e)} className="rounded-xl border border-line bg-panel p-3 text-left text-sm text-[#cfd7e6] hover:border-accent-2">
            {e}
          </button>
        ))}
      </div>
    </div>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-panel-2 px-4 py-3 text-sm">{text}</div>
    </div>
  );
}

function AssistantMessage({ m }: { m: UiMessage }) {
  return (
    <div className="flex flex-col gap-3">
      {m.specialists && m.specialists.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {m.specialists.map((s) => (
            <span key={s} className="rounded-full border border-line bg-panel px-2.5 py-0.5 text-xs text-[#cfd7e6]">
              {SPECIALIST_META[s]?.emoji} {SPECIALIST_META[s]?.name ?? s}
            </span>
          ))}
        </div>
      )}

      {m.thinking && (
        <details className="rounded-lg border border-line/60 bg-panel/50 px-3 py-2 text-xs text-muted">
          <summary className="cursor-pointer select-none">Raționament</summary>
          <div className="mt-2 whitespace-pre-wrap">{m.thinking}</div>
        </details>
      )}

      {m.activity && m.activity.length > 0 && (
        <div className="flex flex-wrap gap-1.5 text-[11px] text-muted">
          {m.activity.map((a, i) => (
            <span key={i} className="rounded bg-panel px-2 py-0.5">⚙️ {a}</span>
          ))}
        </div>
      )}

      {m.content && <Markdown>{m.content}</Markdown>}

      {m.streaming && m.status && (
        <div className="flex items-center gap-2 text-sm text-muted">
          <span className="dot-pulse text-accent"><span>●</span><span>●</span><span>●</span></span>
          {m.status}
        </div>
      )}

      {m.critique !== undefined && m.critique !== "" && (
        <div className="rounded-xl border border-red-400/30 bg-red-500/5 p-4">
          <div className="mb-2 text-sm font-semibold text-red-300">😈 Avocatul diavolului</div>
          <Markdown>{m.critique}</Markdown>
        </div>
      )}

      {m.error && <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">{m.error}</div>}

      {((m.sources && m.sources.length > 0) || (m.webSources && m.webSources.length > 0)) && !m.streaming && (
        <details className="text-xs text-muted">
          <summary className="cursor-pointer select-none">
            Surse: {m.sources?.length ?? 0} din bibliotecă{m.webSources && m.webSources.length > 0 ? `, ${m.webSources.length} de pe web` : ""}
          </summary>
          <ul className="mt-2 flex flex-col gap-2">
            {m.sources?.map((s, i) => (
              <li key={i} className="rounded-lg border border-line bg-panel p-2">
                <div className="text-[#cfd7e6]">
                  {SPECIALIST_META[s.specialist]?.emoji} {s.title}
                  {s.heading ? ` — ${s.heading}` : ""}
                </div>
                <div className="mt-1 line-clamp-2">{s.excerpt}</div>
              </li>
            ))}
            {m.webSources?.map((w) => (
              <li key={w.url}>
                🌐 <a href={w.url} target="_blank" rel="noopener noreferrer" className="text-accent-2 underline">{w.title || w.url}</a>
              </li>
            ))}
          </ul>
        </details>
      )}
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
