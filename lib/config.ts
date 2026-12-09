import { getIdentity } from "./identity";

// Configurație centralizată. Toate valorile vin din variabile de mediu (Vercel / .env.local).

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Lipsește variabila de mediu ${name}. Vezi .env.example.`);
  return value;
}

export const config = {
  get appName() {
    return getIdentity().appName;
  },
  // Modelul principal (răspunsuri) și cel pentru rutare/critic. Poți pune
  // claude-haiku-5-5 la ROUTER_MODEL ca să reduci costul rutării.
  model: process.env.CLAUDE_MODEL || "claude-opus-5-5",
  routerModel: process.env.ROUTER_MODEL || "claude-opus-5-5",
  criticModel: process.env.CRITIC_MODEL || process.env.CLAUDE_MODEL || "claude-opus-5-5",
  voyageModel: process.env.VOYAGE_MODEL || "voyage-3.5",
  get supabaseUrl() {
    return required("SUPABASE_URL");
  },
  get supabaseServiceKey() {
    return required("SUPABASE_SERVICE_ROLE_KEY");
  },
  get voyageApiKey() {
    return process.env.VOYAGE_API_KEY || null;
  },
};
