export type Priority = "high" | "mid" | "low";
export const PRIORITY_ORDER: Record<string, number> = { high: 0, mid: 1, low: 2 };
export const PRIORITY_LABEL: Record<string, string> = { high: "высокий", mid: "средний", low: "низкий" };

export const TOUCH_LABEL: Record<string, string> = {
  queued: "не написано",
  sent: "написано",
  reminded: "напомнили",
  yes: "сказали «да»",
  question: "вопрос",
  no: "отказ",
  silent: "без ответа",
};
export const NO_TOUCH = "нет касания";

export interface LeadContact {
  person: string | null; role: string | null; email: string | null; phone: string | null;
  channel_url: string | null; created_at: string | null;
}

export function sortLeads<T extends { priority: string | null; company: string }>(list: T[]): T[] {
  const rank = (p: string | null) => PRIORITY_ORDER[p ?? ""] ?? 3;
  return [...list].sort((a, b) => rank(a.priority) - rank(b.priority) || a.company.localeCompare(b.company, "ru"));
}

/** First contact's email, else phone, else "—"; " +N" when more contacts exist. */
export function bestContact(contacts: LeadContact[]): string {
  if (!contacts.length) return "—";
  const first = contacts[0]!;
  const base = first.email || first.phone || "—";
  return contacts.length > 1 ? `${base} +${contacts.length - 1}` : base;
}

export function touchLabel(status: string | null | undefined): string {
  return status ? TOUCH_LABEL[status] ?? status : NO_TOUCH;
}

export function withScheme(url: string): string {
  const u = url.trim();
  return /^https?:\/\//i.test(u) ? u : `https://${u.replace(/^\/+/, "")}`;
}
