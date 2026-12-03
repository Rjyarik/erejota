export const ALLOWED_EMAILS = ["rjyarik@gmail.com", "rauryuco@gmail.com"] as const;

export function isAllowedEmail(email: string | null | undefined): boolean {
  return !!email && (ALLOWED_EMAILS as readonly string[]).includes(email.trim().toLowerCase());
}

export type Project = "erejota" | "rauyryu";
export type TouchStatus = "queued" | "sent" | "reminded" | "yes" | "question" | "no" | "silent";
export type GroupKey = "due" | "queued" | "waiting" | "closed";

export interface QueueTouch {
  id: string;
  status: TouchStatus;
  contacted_at: string | null;
  reminded_at: string | null;
  answered_at: string | null;
}

export const REMIND_AFTER_DAYS = 2;

/** Local calendar date as YYYY-MM-DD. */
export function isoDate(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function daysBetween(from: string, today: string): number {
  return Math.round((Date.parse(today + "T00:00:00Z") - Date.parse(from + "T00:00:00Z")) / 86400000);
}

export function groupOf(t: QueueTouch, today: string): GroupKey {
  if (t.status === "queued") return "queued";
  if (t.status === "sent" || t.status === "reminded") {
    const ref = t.status === "sent" ? t.contacted_at : t.reminded_at;
    if (ref && daysBetween(ref, today) >= REMIND_AFTER_DAYS) return "due";
    return "waiting";
  }
  return "closed";
}

export function groupTouches<T extends QueueTouch>(list: T[], today: string): Record<GroupKey, T[]> {
  const out: Record<GroupKey, T[]> = { due: [], queued: [], waiting: [], closed: [] };
  for (const t of list) out[groupOf(t, today)].push(t);
  return out;
}

export interface StatusAction {
  label: string;
  patch: Partial<Pick<QueueTouch, "status" | "contacted_at" | "reminded_at" | "answered_at">>;
}

export function actionsFor(group: GroupKey, today: string): StatusAction[] {
  switch (group) {
    case "queued":
      return [
        { label: "Написал", patch: { status: "sent", contacted_at: today } },
        { label: "Не подходит", patch: { status: "no" } },
      ];
    case "due":
      return [
        { label: "Напомнил", patch: { status: "reminded", reminded_at: today } },
        { label: "Без ответа", patch: { status: "silent" } },
      ];
    case "waiting":
      return answerActions(today);
    case "closed":
      return [{ label: "Вернуть в очередь", patch: { status: "queued" } }];
  }
}

function answerActions(today: string): StatusAction[] {
  return [
    { label: "Ответил: да", patch: { status: "yes", answered_at: today } },
    { label: "Задал вопрос", patch: { status: "question", answered_at: today } },
    { label: "Отказ", patch: { status: "no", answered_at: today } },
  ];
}
