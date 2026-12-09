// Tipuri partajate între server și client (fără importuri de server aici).
import type { Live } from "./live";

export type ResearchMode = "auto" | "on" | "off";

export interface ChatRequest {
  conversationId?: string | null;
  message: string;
  critic?: boolean;
  research?: ResearchMode;
  board?: boolean;
  specialists?: string[];
  businessId?: string | null;
}

export interface Business {
  id: string;
  slug: string;
  name: string;
  url: string | null;
  role: string | null;
  kind: "proprie" | "client" | "test";
}

export interface CitationRef {
  key: string;
  label: string; // ex. „Kahneman & Tversky (1979)”
  title: string;
  evidence: string; // A | B | C | D
  status: string; // ok | contestat | retras
  url: string | null;
}

export interface SourceRef {
  title: string;
  heading: string | null;
  specialist: string;
  excerpt: string;
  layer?: string | null;
  citations?: CitationRef[];
}

export interface WebSourceRef {
  url: string;
  title: string;
}

export type ChatEvent =
  | { type: "start"; conversationId: string; messageId: number }
  | { type: "status"; message: string }
  | { type: "meta"; conversationId: string; specialists: string[]; title?: string; web: boolean; business?: string | null }
  | { type: "sources"; sources: SourceRef[]; memories?: number }
  | { type: "thinking"; delta: string }
  | { type: "text"; delta: string }
  | { type: "tool"; name: string; label: string }
  | { type: "tool_result"; name: string; label: string; ok: boolean }
  | { type: "critic_start" }
  | { type: "critic"; delta: string }
  | { type: "web_error"; code: string }
  | { type: "done"; webSources: WebSourceRef[]; usage?: UsageSummary; webErrors?: string[] }
  | { type: "error"; message: string }
  | { type: "stopped" };

// Nota dată unui răspuns (👍 / 👎 și comentariu).
export interface Feedback {
  rating: 1 | -1 | null;
  comment?: string;
  by?: string;
  at?: string;
}

// Starea unui răspuns salvat: „running” cât timp serverul încă lucrează la el.
export type MessageStatus = "running" | "done" | "error" | "stopped";

export interface StoredMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
  metadata: {
    specialists?: string[];
    sources?: SourceRef[];
    critique?: string;
    toolsUsed?: string[];
    webSources?: WebSourceRef[];
    board?: boolean;
    usage?: UsageSummary;
    web?: boolean;
    webErrors?: string[];
    status?: MessageStatus;
    started_at?: string;
    live?: Live;
    error?: string;
    cancel?: boolean;
    feedback?: Feedback;
  };
  created_at: string;
}

export const SPECIALIST_META: Record<string, { name: string; emoji: string }> = {
  sales: { name: "Sales", emoji: "🎯" },
  marketing: { name: "Marketing", emoji: "📣" },
  strategy: { name: "Strategie", emoji: "♟️" },
  ecommerce: { name: "E-commerce", emoji: "🛒" },
  finance: { name: "Finanțe", emoji: "💰" },
  psychology: { name: "Psihologie & Negociere", emoji: "🧠" },
  content: { name: "Scripturi & Conținut", emoji: "🎬" },
  general: { name: "General", emoji: "📚" },
};

export const MEMORY_KINDS: Record<string, string> = {
  profil: "Profil afacere",
  obiectiv: "Obiectiv",
  decizie: "Decizie",
  experiment: "Experiment",
  lectie: "Lecție",
  fapt: "Fapt / context",
};

// Costul unui răspuns (vezi lib/usage.ts).
export interface UsageSummary {
  total_usd: number;
  input_tokens: number;
  output_tokens: number;
  cache_read_tokens: number;
  cache_write_tokens: number;
  web_searches: number;
  calls: number;
  by_stage: Record<string, { usd: number; calls: number; input: number; output: number }>;
  models: string[];
  price_unknown_models: string[];
}
