import type { Locale } from "@/content";
import type { PlanId } from "@/content/pricing";
import type { BriefFields, ChatAdapter, ChatEvent, ChatMessage, SubmitMeta } from "./adapter";

const UTM_KEY = "ej-utm";

/** Stores utm_* parameters from the landing URL once per session. */
export function captureUtm() {
  try {
    const p = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    p.forEach((v, k) => {
      if (k.startsWith("utm_")) utm[k.slice(0, 40)] = v.slice(0, 200);
    });
    if (Object.keys(utm).length) sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
  } catch {
    /* ignore */
  }
}

function readUtm(): Record<string, string> | null {
  try {
    const s = sessionStorage.getItem(UTM_KEY);
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
}

/** Talks to the server chat and lead endpoints; streams events. */
export class RealChatAdapter implements ChatAdapter {
  readonly isDemo = false;
  private known: Partial<BriefFields> = {};
  private ageRestricted = false;
  private shown = new Set<string>();
  private pending: string | null = null;
  private draft = "";
  private summaryShown = false;

  async *sendMessage(
    history: ChatMessage[],
    pageLang: Locale,
    preselectedPlan: PlanId | null,
  ): AsyncIterable<ChatEvent> {
    let res: Response;
    try {
      res = await fetch("/api/public/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: history.slice(-41),
          lang: pageLang,
          plan: preselectedPlan,
          known: this.known,
          shown: [...this.shown],
          pending: this.pending,
          draft: this.draft,
          summaryShown: this.summaryShown,
        }),
      });
    } catch {
      yield { type: "error", code: "ai_unavailable" };
      return;
    }
    if (!res.ok || !res.body) {
      yield { type: "error", code: res.status === 429 ? "rate_limit" : "ai_unavailable" };
      return;
    }
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let i: number;
      while ((i = buf.indexOf("\n\n")) >= 0) {
        const chunk = buf.slice(0, i);
        buf = buf.slice(i + 2);
        const line = chunk.split("\n").find((l) => l.startsWith("data:"));
        if (!line) continue;
        let ev: any;
        try {
          ev = JSON.parse(line.slice(5).trim());
        } catch {
          continue;
        }
        if (ev.type === "works") ev.ids.forEach((x: string) => this.shown.add(x));
        if (ev.type === "field") this.known[ev.key as keyof BriefFields] = ev.value;
        if (ev.type === "flag" && ev.flag === "question") {
          this.pending = ev.key;
          this.draft = typeof ev.draft === "string" ? ev.draft : "";
        }
        if (ev.type === "flag" && ev.flag === "summary") {
          this.summaryShown = true;
          this.pending = null;
        }
        if (ev.type === "flag" && ev.flag === "age_restricted") {
          this.ageRestricted = ev.value === true;
          continue;
        }
        if (ev.type === "flag" && ev.flag === "human") continue;
        yield ev as ChatEvent;
        if (ev.type === "done" || ev.type === "error") return;
      }
    }
  }

  async submitBrief(
    fields: BriefFields,
    transcript: ChatMessage[],
    consent: boolean,
    meta?: SubmitMeta,
  ): Promise<{ ok: boolean }> {
    const res = await fetch("/api/public/submit-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields,
        consent,
        lang: meta?.lang ?? "es",
        source: meta?.source ?? (transcript.length ? "chat" : "form"),
        plan: meta?.plan ?? null,
        age_restricted: this.ageRestricted,
        transcript: transcript.slice(-80),
        utm: readUtm(),
        hp: meta?.hp ?? "",
      }),
    });
    if (!res.ok) return { ok: false };
    const j = (await res.json()) as { ok?: boolean };
    return { ok: j.ok === true };
  }
}
