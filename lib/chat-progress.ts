// Progresul unui răspuns care rulează pe server, independent de pagină.
// Textul, critica și pașii („cine lucrează acum”) se salvează periodic în
// rândul mesajului, ca pagina să le poată relua dacă a fost închisă.
// Oprirea vine tot prin baza de date: /api/chat/cancel pune metadata.cancel,
// iar salvarea periodică observă asta și oprește lucrul.

import { applyLive, newLive, type Live } from "./live";
import { db } from "./supabase";
import type { ChatEvent, MessageStatus } from "./types";

const FLUSH_EVERY_MS = 2000;

export class ChatProgress {
  content = "";
  critique: string | undefined;
  live: Live;
  readonly startedAt: string;
  private timer: ReturnType<typeof setInterval> | null = null;
  private flushing: Promise<void> | null = null;
  private dirty = false;
  private finished = false;

  constructor(
    readonly messageId: number,
    critic: boolean,
    private readonly abort: AbortController,
  ) {
    this.startedAt = new Date().toISOString();
    this.live = newLive(critic, Date.parse(this.startedAt));
  }

  apply(e: ChatEvent) {
    this.live = applyLive(this.live, e);
    if (e.type === "text") this.content += e.delta;
    else if (e.type === "critic_start") this.critique = "";
    else if (e.type === "critic") this.critique = (this.critique ?? "") + e.delta;
    if (e.type !== "thinking") this.dirty = true;
  }

  // Salvăm la interval fix (nu la fiecare eveniment) și verificăm oprirea
  // chiar și când modelul tace (căutări web, gândire lungă).
  start() {
    this.timer = setInterval(() => void this.flush(), FLUSH_EVERY_MS);
  }

  private flush(): Promise<void> {
    if (this.finished || this.flushing) return this.flushing ?? Promise.resolve();
    this.flushing = (async () => {
      try {
        const dirty = this.dirty;
        this.dirty = false;
        // Condiția pe metadata->>cancel face scrierea atomică față de oprire:
        // dacă s-a cerut oprirea, nu se potrivește niciun rând.
        const query = dirty
          ? db()
              .from("messages")
              .update({ content: this.content, metadata: this.runningMetadata() })
              .eq("id", this.messageId)
              .is("metadata->>cancel", null)
              .select("id")
          : db().from("messages").select("id").eq("id", this.messageId).is("metadata->>cancel", null);
        const { data, error } = await query;
        if (error) {
          this.dirty = this.dirty || dirty;
          console.warn("chat progress:", error.message);
          return;
        }
        if (!this.finished && (data ?? []).length === 0) this.abort.abort();
      } finally {
        this.flushing = null;
      }
    })();
    return this.flushing;
  }

  private runningMetadata() {
    return { status: "running" as MessageStatus, started_at: this.startedAt, live: this.live, critique: this.critique };
  }

  // Salvarea finală nu mai ține cont de oprire: rezultatul trebuie păstrat.
  async finish(status: MessageStatus, metadata: Record<string, unknown>) {
    this.finished = true;
    if (this.timer) clearInterval(this.timer);
    await this.flushing?.catch(() => {});
    const { error } = await db()
      .from("messages")
      .update({
        content: this.content,
        metadata: { critique: this.critique, ...metadata, status, started_at: this.startedAt, live: this.live },
      })
      .eq("id", this.messageId);
    if (error) throw new Error(error.message);
  }
}
