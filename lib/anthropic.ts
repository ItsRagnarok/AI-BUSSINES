import Anthropic from "@anthropic-ai/sdk";

let client: Anthropic | null = null;

// Citește ANTHROPIC_API_KEY din mediu.
export function anthropic(): Anthropic {
  if (!client) client = new Anthropic();
  return client;
}

export { Anthropic };
