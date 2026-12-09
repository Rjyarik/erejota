import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminShell } from "@/components/admin/AdminShell";
import { isAllowedEmail, type Project } from "@/lib/admin/queue";

export const Route = createFileRoute("/admin/companies")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Компании · ERRE JOTA админка" },
      { name: "description", content: "Внутренняя панель ERRE JOTA." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Компании · ERRE JOTA админка" },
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
  component: CompaniesPage,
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
const PAGE = 50;

interface Contact {
  person: string | null;
  role: string | null;
  channel_url: string | null;
}
interface AccountRow {
  id: string;
  company: string;
  city: string | null;
  niche: string | null;
  hook: string | null;
  website: string | null;
  source: string | null;
  created_at: string | null;
  crm_touches: { id: string }[];
  crm_contacts: Contact[];
}

const LINK = {
  target: "_blank",
  rel: "noopener noreferrer",
  className: "text-primary underline underline-offset-2",
} as const;

function CompaniesPage() {
  const { email } = Route.useRouteContext();
  const [project, setProject] = useState<Project>("erejota");
  const [country, setCountry] = useState<"all" | "es" | "ru">("all");
  const [niche, setNiche] = useState("all");
  const [rows, setRows] = useState<AccountRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE);

  useEffect(() => {
    let alive = true;
    setRows(null);
    setError(null);
    setNiche("all");
    let q = supabase
      .from("crm_accounts")
      .select(
        "id, company, city, niche, hook, website, source, created_at, crm_touches(id), crm_contacts(person, role, channel_url)",
      )
      .eq("project", project);
    if (project === "rauyryu" && country !== "all") q = q.eq("country", country);
    q.order("created_at", { ascending: true })
      .range(0, 4999)
      .then(({ data, error: err }) => {
        if (!alive) return;
        if (err) {
          setError("Не удалось загрузить компании: " + err.message);
          setRows([]);
        } else {
          const list = ((data ?? []) as unknown as AccountRow[]).filter(
            (a) => a.crm_touches.length === 0,
          );
          // stable sort keeps created_at order inside each group
          list.sort(
            (a, b) => Number(b.crm_contacts.length > 0) - Number(a.crm_contacts.length > 0),
          );
          setRows(list);
        }
      });
    return () => {
      alive = false;
    };
  }, [project, country]);

  useEffect(() => setShown(PAGE), [project, country, niche]);

  const niches = useMemo(
    () =>
      Array.from(new Set((rows ?? []).map((r) => r.niche).filter((n): n is string => !!n))).sort(
        (a, b) => a.localeCompare(b),
      ),
    [rows],
  );
  const filtered = useMemo(
    () => (rows ?? []).filter((r) => niche === "all" || r.niche === niche),
    [rows, niche],
  );

  return (
    <AdminShell email={email}>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight">Компании без касаний</h1>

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

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="text-sm">
          <span className="sr-only">Ниша</span>
          <select
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            className="min-h-11 max-w-[280px] rounded-xl border border-input bg-background px-3 text-sm"
          >
            <option value="all">Все ниши</option>
            {niches.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <div className="rounded-2xl border border-border px-3 py-2">
          <span className="text-xl font-semibold">{rows ? filtered.length : "–"}</span>{" "}
          <span className="text-xs text-muted-foreground">компаний</span>
        </div>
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
      {rows && filtered.length === 0 && !error && (
        <p className="mt-8 text-sm text-muted-foreground">Таких компаний нет.</p>
      )}

      <div className="mt-6 space-y-3">
        {filtered.slice(0, shown).map((a) => (
          <article key={a.id} className="rounded-2xl border border-border p-4">
            <h2 className="font-semibold">{a.company}</h2>
            {(a.city || a.niche) && (
              <div className="mt-2 flex flex-wrap gap-2">
                {[a.city, a.niche].filter(Boolean).map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground"
                  >
                    {c}
                  </span>
                ))}
              </div>
            )}
            {a.hook && <p className="mt-2 whitespace-pre-line text-sm">{a.hook}</p>}
            <div className="mt-2 space-y-1 text-sm">
              {a.crm_contacts.length ? (
                a.crm_contacts.map((c, i) => (
                  <div key={i}>
                    {[c.person, c.role].filter(Boolean).join(" · ") || "Контакт"}
                    {c.channel_url && (
                      <>
                        {" "}
                        ·{" "}
                        <a href={c.channel_url} {...LINK}>
                          Профиль
                        </a>
                      </>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-muted-foreground">ЛПР не найден</div>
              )}
            </div>
            {(a.website || a.source) && (
              <div className="mt-2 flex gap-4 text-sm">
                {a.website && (
                  <a href={a.website} {...LINK}>
                    Сайт
                  </a>
                )}
                {a.source && (
                  <a href={a.source} {...LINK}>
                    Источник
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>

      {filtered.length > shown && (
        <button
          onClick={() => setShown((s) => s + PAGE)}
          className="mt-6 min-h-11 w-full rounded-full border border-border text-sm"
        >
          Показать ещё ({filtered.length - shown})
        </button>
      )}
    </AdminShell>
  );
}
