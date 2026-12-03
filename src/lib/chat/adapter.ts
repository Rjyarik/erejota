import type { Locale } from "@/content";
import type { PlanId } from "@/content/pricing";

export const BRIEF_KEYS = [
  "brand",
  "name",
  "email",
  "website",
  "first_product",
  "plan_interest",
  "project_summary",
] as const;
export type BriefKey = (typeof BRIEF_KEYS)[number];
export type BriefFields = Record<BriefKey, string>;

export const emptyBrief = (): BriefFields =>
  Object.fromEntries(BRIEF_KEYS.map((k) => [k, ""])) as BriefFields;

export interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

export type ChatEvent =
  | { type: "text"; text: string }
  /** Streaming piece of the current assistant message; "text_end" closes it. */
  | { type: "text_delta"; text: string }
  | { type: "text_end" }
  | { type: "works"; ids: string[] }
  | { type: "field"; key: BriefKey; value: string }
  | {
      type: "flag";
      flag: "question";
      key: BriefKey;
      chips?: string[] | undefined;
      skippable?: boolean | undefined;
    }
  | { type: "flag"; flag: "summary" }
  | { type: "done" }
  | { type: "error"; code: "ai_unavailable" | "rate_limit" };

export interface SubmitMeta {
  lang: Locale;
  plan: PlanId | null;
  source: "chat" | "form";
  /** Honeypot value; must stay empty. */
  hp?: string;
}

export interface ChatAdapter {
  readonly isDemo: boolean;
  sendMessage(
    history: ChatMessage[],
    pageLang: Locale,
    preselectedPlan: PlanId | null,
  ): AsyncIterable<ChatEvent>;
  submitBrief(
    fields: BriefFields,
    transcript: ChatMessage[],
    consent: boolean,
    meta?: SubmitMeta,
  ): Promise<{ ok: boolean }>;
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
