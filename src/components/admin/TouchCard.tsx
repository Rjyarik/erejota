import { useState } from "react";
import { actionsFor, type GroupKey, type StatusAction, type TouchStatus } from "@/lib/admin/queue";

export interface TouchRow {
  id: string;
  project: string;
  status: TouchStatus;
  channel: string | null;
  text: string | null;
  note: string | null;
  contacted_at: string | null;
  reminded_at: string | null;
  answered_at: string | null;
  account: { company: string; city: string | null; niche: string | null } | null;
  contact: { person: string | null; role: string | null; channel_url: string | null } | null;
}

const STATUS_LABEL: Record<TouchStatus, string> = {
  queued: "в очереди",
  sent: "написал",
  reminded: "напомнил",
  yes: "да",
  question: "вопрос",
  no: "отказ",
  silent: "без ответа",
};

const BORDER: Record<string, string> = {
  due: "border-l-destructive",
  queued: "border-l-lilac-400",
  waiting: "border-l-violet-500",
  yes: "border-l-indigo-700",
  question: "border-l-mist-300",
  no: "border-l-hairline",
  silent: "border-l-hairline",
};

function fmt(d: string | null) {
  if (!d) return "";
  const [, m, day] = d.split("-");
  return `${day}.${m}`;
}

function statusDate(t: TouchRow) {
  if (t.status === "sent") return t.contacted_at;
  if (t.status === "reminded") return t.reminded_at;
  if (t.status === "yes" || t.status === "question" || t.status === "no") return t.answered_at;
  return null;
}

export function TouchCard({
  touch,
  group,
  today,
  onAction,
}: {
  touch: TouchRow;
  group: GroupKey;
  today: string;
  onAction: (t: TouchRow, a: StatusAction) => void;
}) {
  const [copied, setCopied] = useState(false);
  const border = group === "closed" ? BORDER[touch.status] : BORDER[group];
  const date = statusDate(touch);
  const chips = [touch.account?.city, touch.account?.niche, touch.channel].filter(Boolean) as string[];
  const who = [touch.contact?.person, touch.contact?.role].filter(Boolean).join(", ");

  async function copy() {
    if (!touch.text) return;
    let ok = false;
    try {
      await navigator.clipboard.writeText(touch.text);
      ok = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = touch.text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand("copy");
      ta.remove();
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }

  return (
    <article className={"rounded-2xl border border-border border-l-4 bg-background p-4 " + border}>
      <h3 className="text-base font-semibold leading-tight">{touch.account?.company ?? "—"}</h3>
      {who && <p className="mt-0.5 text-sm text-muted-foreground">{who}</p>}
      <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
        {chips.map((c) => (
          <span key={c} className="rounded-full bg-muted px-2.5 py-1">{c}</span>
        ))}
        <span className="rounded-full border border-border px-2.5 py-1 font-medium">
          {group === "due" ? "пора напомнить" : STATUS_LABEL[touch.status]}
          {date ? ` · ${fmt(date)}` : ""}
        </span>
      </div>
      {touch.note && <p className="mt-3 text-sm text-muted-foreground">{touch.note}</p>}
      {touch.text && (
        <div className="mt-3 whitespace-pre-wrap rounded-xl border border-border p-3 text-sm leading-relaxed">
          {touch.text}
        </div>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        {touch.contact?.channel_url && (
          <a
            href={touch.contact.channel_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm"
          >
            Открыть профиль
          </a>
        )}
        {touch.text && (
          <button onClick={copy} className="min-h-11 rounded-full border border-border px-4 text-sm" aria-live="polite">
            {copied ? "Скопировано" : "Скопировать текст"}
          </button>
        )}
        {actionsFor(group, today).map((a, i) => (
          <button
            key={a.label}
            onClick={() => onAction(touch, a)}
            className={
              "min-h-11 rounded-full px-4 text-sm " +
              (i === 0 ? "bg-primary font-medium text-primary-foreground" : "border border-border")
            }
          >
            {a.label}
          </button>
        ))}
      </div>
    </article>
  );
}
