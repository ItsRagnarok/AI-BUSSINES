// Progresul unui răspuns, construit din evenimentele reale ale serverului.
// Același cod rulează pe server (se salvează în baza de date, ca pagina să
// poată reveni la un răspuns în lucru) și în browser (afișare în timp real).

import type { ChatEvent, UsageSummary } from "./types";

export type LivePhase = "rutare" | "cautare" | "raspuns" | "critic" | "gata" | "eroare" | "oprit";

export interface LiveTool {
  name: string;
  label: string;
  done: boolean;
}

export interface Live {
  phase: LivePhase;
  startedAt: number;
  endedAt?: number;
  specialists: string[];
  web?: boolean;
  business?: string | null;
  library?: number;
  memories?: number;
  tools: LiveTool[];
  webErrors: string[];
  critic: boolean;
  status?: string;
  usage?: UsageSummary;
}

export function newLive(critic: boolean, startedAt = Date.now()): Live {
  return { phase: "rutare", startedAt, specialists: [], tools: [], webErrors: [], critic };
}

export function applyLive(live: Live, e: ChatEvent): Live {
  switch (e.type) {
    case "status":
      return { ...live, status: e.message };
    case "meta":
      return { ...live, phase: "cautare", specialists: e.specialists, web: e.web, business: e.business ?? null };
    case "sources":
      return { ...live, phase: "raspuns", library: e.sources.length, memories: e.memories };
    case "tool":
      // Căutările și citirea linkurilor rulează pe server: sunt gata când apar.
      return { ...live, status: `${e.label}…`, tools: [...live.tools, { name: e.name, label: e.label, done: e.name === "web_search" || e.name === "web_fetch" }] };
    case "tool_result": {
      const tools = [...live.tools];
      const i = tools.findIndex((t) => t.name === e.name && !t.done);
      if (i >= 0) tools[i] = { ...tools[i], done: true };
      return { ...live, tools };
    }
    case "web_error":
      return { ...live, webErrors: [...live.webErrors, e.code] };
    case "critic_start":
      return { ...live, phase: "critic", status: "Avocatul diavolului verifică…" };
    case "done":
      return { ...live, phase: "gata", usage: e.usage, endedAt: Date.now(), status: undefined };
    case "error":
      return { ...live, phase: "eroare", endedAt: Date.now(), status: undefined };
    case "stopped":
      return { ...live, phase: "oprit", endedAt: Date.now(), status: undefined };
    default:
      return live;
  }
}

// Un răspuns „în lucru” mai vechi de atât a fost oprit de platformă
// (limita de durată a funcției); nu mai așteptăm după el.
export const STALE_AFTER_MS = 6 * 60 * 1000;
