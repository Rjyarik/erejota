import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminShell } from "@/components/admin/AdminShell";
import { TouchCard, type TouchRow } from "@/components/admin/TouchCard";
import {
  groupTouches,
  isAllowedEmail,
  isoDate,
  type GroupKey,
  type Project,
  type StatusAction,
} from "@/lib/admin/queue";

export const Route = createFileRoute("/admin/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Очередь касаний · ERRE JOTA админка" },
      { name: "description", content: "Внутренняя панель ERRE JOTA." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Очередь касаний · ERRE JOTA админка" },
      { property: "og:description", content: "Внутренняя панель ERRE JOTA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/admin/login" });
    if (!isAllowedEmail(data.user.email)) {
      await supabase.auth.signOut();
      throw redirect({ to: "/admin/login" });
    }
    return { email: data.user.email as string };
  },
  component: QueuePage,
});

const PROJECTS: { id: Project; label: string }[] = [
  { id: "erejota", label: "ERRE JOTA" },
  { id: "rauyryu", label: "Rau y Ryu" },
];

const COUNTRIES: { id: "all" | "es" | "ru"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "es", label: "Испания" },
  { id: "ru", label: "Россия" },
];

const GROUPS: { key: GroupKey; title: string }[] = [
  { key: "due", title: "Пора напомнить" },
  { key: "queued", title: "Написать сейчас" },
  { key: "waiting", title: "Ждём ответа" },
  { key: "closed", title: "Закрытые" },
];

const SELECT =
  "id, project, status, channel, text, note, contacted_at, reminded_at, answered_at, created_at, account:crm_accounts!inner(company, city, niche, country), contact:crm_contacts(person, role, channel_url)";

function QueuePage() {
  const { email } = Route.useRouteContext();
  const [project, setProject] = useState<Project>("erejota");
  const [country, setCountry] = useState<"all" | "es" | "ru">("all");
  const [rows, setRows] = useState<TouchRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const today = isoDate(new Date());

  useEffect(() => {
    let alive = true;
    setRows(null);
    let q = supabase.from("crm_touches").select(SELECT).eq("project", project);
    if (project === "rauyryu" && country !== "all") q = q.eq("account.country", country);
    q.order("created_at", { ascending: true }).then(({ data, error: err }) => {
      if (!alive) return;
      if (err) {
        setError("Не удалось загрузить касания: " + err.message);
        setRows([]);
      } else setRows((data ?? []) as unknown as TouchRow[]);
    });
    return () => {
      alive = false;
    };
  }, [project, country]);

  const groups = useMemo(() => groupTouches(rows ?? [], today), [rows, today]);

  async function onAction(t: TouchRow, a: StatusAction) {
    setError(null);
    const before = t;
    setRows((rs) => rs?.map((r) => (r.id === t.id ? { ...r, ...a.patch } : r)) ?? rs);
    const { error: err } = await supabase.from("crm_touches").update(a.patch).eq("id", t.id);
    if (err) {
      setRows((rs) => rs?.map((r) => (r.id === t.id ? before : r)) ?? rs);
      setError(
        `Не удалось сохранить «${a.label}» для ${t.account?.company ?? "касания"}: ${err.message}`,
      );
    }
  }

  const tiles = [
    { label: "написать", n: groups.queued.length },
    { label: "повтор", n: groups.due.length },
    { label: "ждём ответа", n: groups.waiting.length },
    { label: "сказали «да»", n: groups.closed.filter((r) => r.status === "yes").length },
  ];

  return (
    <AdminShell email={email}>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight">Очередь касаний</h1>

      <div
        role="tablist"
        aria-label="Проект"
        className="mt-4 inline-flex rounded-full border border-border p-1"
      >
        {PROJECTS.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={project === p.id}
            onClick={() => setProject(p.id)}
            className={
              "min-h-10 rounded-full px-4 text-sm " +
              (project === p.id
                ? "bg-primary font-medium text-primary-foreground"
                : "text-foreground")
            }
          >
            {p.label}
          </button>
        ))}
      </div>

      {project === "rauyryu" && (
        <div role="tablist" aria-label="Страна" className="mt-3 ml-1 flex gap-2">
          {COUNTRIES.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={country === c.id}
              onClick={() => setCountry(c.id)}
              className={
                "min-h-10 rounded-full border px-4 text-sm " +
                (country === c.id
                  ? "border-primary font-medium text-primary"
                  : "border-border text-foreground")
              }
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className="rounded-2xl border border-border p-3">
            <div className="text-2xl font-semibold">{rows ? t.n : "–"}</div>
            <div className="text-xs text-muted-foreground">{t.label}</div>
          </div>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-destructive p-3 text-sm text-destructive"
        >
          {error}
        </div>
      )}

      {rows === null && <p className="mt-8 text-sm text-muted-foreground">Загружаем…</p>}
      {rows && rows.length === 0 && !error && (
        <p className="mt-8 text-sm text-muted-foreground">В этом проекте пока нет касаний.</p>
      )}

      {GROUPS.map((g) =>
        groups[g.key].length ? (
          <section key={g.key} className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              {g.title} · {groups[g.key].length}
            </h2>
            <div className="mt-3 space-y-3">
              {groups[g.key].map((t) => (
                <TouchCard key={t.id} touch={t} group={g.key} today={today} onAction={onAction} />
              ))}
            </div>
          </section>
        ) : null,
      )}
    </AdminShell>
  );
}
