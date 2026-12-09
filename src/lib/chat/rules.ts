/** Chat and lead rules shared by the server routes and tests. Pure functions only. */
import type { ChatMessage } from "./adapter";

export const LIMITS = {
  perTenMinutes: 20,
  perDay: 60,
  maxConversationMessages: 40,
  maxOutputTokens: 600,
  maxInputChars: 1500,
  maxLeadBodyBytes: 20 * 1024,
} as const;

/** Returns why a conversation must be refused, or null when it may continue. */
export function checkConversation(
  history: ChatMessage[],
): "too_long" | "input_too_long" | "empty" | null {
  if (history.length === 0) return "empty";
  if (history.length > LIMITS.maxConversationMessages) return "too_long";
  const last = history[history.length - 1]!;
  if (last.role !== "user" || !last.text.trim()) return "empty";
  if (last.text.length > LIMITS.maxInputChars) return "input_too_long";
  return null;
}

export type PlanInterest = "start" | "monthly" | "undecided";

/** Maps the visitor's free-text / chip answer to the stored plan_interest value. */
export function normalizePlanInterest(v: string): PlanInterest {
  const s = v.toLowerCase();
  if (s === "start" || s === "monthly" || s === "undecided") return s;
  if (/(no lo s[eé]|not sure|undecided|todav[ií]a|a[uú]n no|yet)/.test(s)) return "undecided";
  if (/(mensual|monthly|cada mes|every month|month)/.test(s)) return "monthly";
  if (/(pieza|piece|empezar|start|una sola|one)/.test(s)) return "start";
  return "undecided";
}
