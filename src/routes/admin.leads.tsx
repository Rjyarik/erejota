import { createFileRoute, redirect } from "@tanstack/react-router";
import { Fragment, useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminShell } from "@/components/admin/AdminShell";
import { isAllowedEmail, type Project } from "@/lib/admin/queue";
import {
  NO_TOUCH,
  PRIORITY_LABEL,
  bestContact,
  sortLeads,
  touchLabel,
  withScheme,
  type LeadContact,
} from "@/lib/admin/leads";

export const Route = createFileRoute("/admin/leads")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Лиды · ERRE JOTA админка" },
      { name: "description", content: "Внутренняя панель ERRE JOTA." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Лиды · ERRE JOTA админка" },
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
  component: LeadsPage,
});

const PROJECTS: { id: Project; label: string }[] = [
  { id: "erejota", label: "ERRE JOTA" },
  { id: "rauyryu", label: "Rau y Ryu" },
];

interface Lead {
  id: string;
  company: string;
  priority: string | null;
  city: string | null;
  niche: string | null;
  hook: string | null;
  website: string | null;
  instagram: string | null;
  linkedin: string | null;
  source: string | null;
  created_at: string | null;
  crm_contacts: LeadContact[];
  crm_touches: { step: number; status: string }[];
}

const PILL: Record<string, string> = {
  high: "bg-emerald-100 text-emerald-900",
  mid: "bg-sky-100 text-sky-900",
  low: "bg-muted text-muted-foreground",
};

function distinct(rows: Lead[], k: "city" | "niche" | "priority") {
  return Array.from(new Set(rows.map((r) => r[k]).filter((v): v is string => !!v))).sort((a, b) =>
    a.localeCompare(b, "ru"),
  );
}

function Copy({ value }: { value: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        navigator.clipboard?.writeText(value).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1200);
        });
      }}
      className="underline decoration-dotted underline-offset-2"
      title="Скопировать"
    >
      {value}
      {done && <span className="ml-2 text-xs text-muted-foreground">скопировано</span>}
    </button>
  );
}

function LinkBtn({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={withScheme(href)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="inline-flex min-h-10 items-center rounded-full border border-border px-4 text-sm"
    >
      {label}
    </a>
  );
}

function LeadsPage() {
  const { email } = Route.useRouteContext();
  const [project, setProject] = useState<Project>("erejota");
  const [rows, setRows] = useState<Lead[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [city, setCity] = useState("all");
  const [niche, setNiche] = useState("all");
  const [prio, setPrio] = useState("all");
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setRows(null);
    setError(null);
    setCity("all");
    setNiche("all");
    setPrio("all");
    setOpen(null);
    supabase
      .from("crm_accounts")
      .select(
        "id, company, priority, city, niche, hook, website, instagram, linkedin, source, created_at, crm_contacts(person, role, email, phone, channel_url, created_at), crm_touches(step, status)",
      )
      .eq("project", project)
      .range(0, 4999)
      .then(({ data, error: err }) => {
        if (!alive) return;
        if (err) {
          setError("Не удалось загрузить компании: " + err.message);
          return;
        }
        const list = ((data ?? []) as unknown as Lead[]).map((r) => ({
          ...r,
          crm_contacts: [...r.crm_contacts].sort((a, b) =>
            (a.created_at ?? "").localeCompare(b.created_at ?? ""),
          ),
        }));
        setRows(sortLeads(list));
      });
    return () => {
      alive = false;
    };
  }, [project]);

  const all = rows ?? [];
  const opts = useMemo(
    () => ({
      city: distinct(all, "city"),
      niche: distinct(all, "niche"),
      priority: distinct(all, "priority"),
    }),
    [rows],
  );
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return all.filter(
      (r) =>
        (!s || r.company.toLowerCase().includes(s)) &&
        (city === "all" || r.city === city) &&
        (niche === "all" || r.niche === niche) &&
        (prio === "all" || r.priority === prio),
    );
  }, [rows, q, city, niche, prio]);

  const tiles = [
    { label: "всего", n: all.length },
    { label: "высокий", n: all.filter((r) => r.priority === "high").length },
    { label: "средний", n: all.filter((r) => r.priority === "mid").length },
    { label: "низкий", n: all.filter((r) => r.priority === "low").length },
  ];
  const sel = "min-h-11 rounded-xl border border-input bg-background px-3 text-sm";

  return (
    <AdminShell email={email}>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight">Лиды</h1>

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

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className="rounded-2xl border border-border p-3">
            <div className="text-2xl font-semibold">{rows ? t.n : "–"}</div>
            <div className="text-xs text-muted-foreground">{t.label}</div>
          </div>
        ))}
      </div>

      {error ? (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-destructive p-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : rows === null ? (
        <p className="mt-8 text-sm text-muted-foreground">Загружаем…</p>
      ) : rows.length === 0 ? (
        <p className="mt-8 text-sm text-muted-foreground">В этом проекте пока нет компаний</p>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <label className="flex-1 min-w-[180px]">
              <span className="sr-only">Поиск по компании</span>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Поиск по компании"
                className={sel + " w-full"}
              />
            </label>
            <span className="text-sm text-muted-foreground">
              {filtered.length} из {rows.length}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <label>
              <span className="sr-only">Город</span>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={sel + " w-full"}
              >
                <option value="all">Город: все</option>
                {opts.city.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">Ниша</span>
              <select
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className={sel + " w-full"}
              >
                <option value="all">Ниша: все</option>
                {opts.niche.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">Приоритет</span>
              <select
                value={prio}
                onChange={(e) => setPrio(e.target.value)}
                className={sel + " w-full"}
              >
                <option value="all">Приоритет: все</option>
                {opts.priority.map((v) => (
                  <option key={v} value={v}>
                    {PRIORITY_LABEL[v] ?? v}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <p className="mt-8 text-sm text-muted-foreground">Ничего не найдено</p>
          ) : (
            <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-muted-foreground">
                  <tr className="border-b border-border">
                    <th className="p-3 font-medium">Компания</th>
                    <th className="p-3 font-medium">Приоритет</th>
                    <th className="hidden p-3 font-medium md:table-cell">Город</th>
                    <th className="hidden p-3 font-medium md:table-cell">Ниша</th>
                    <th className="hidden p-3 font-medium md:table-cell">Контакт</th>
                    <th className="p-3 font-medium">Касание</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r) => {
                    const touch = r.crm_touches.find((t) => t.step === 1);
                    const label = touchLabel(touch?.status);
                    const isOpen = open === r.id;
                    const contactLinks = r.crm_contacts.filter((c) => c.channel_url);
                    return (
                      <Fragment key={r.id}>
                        <tr
                          className="cursor-pointer border-b border-border align-top hover:bg-muted/50"
                          onClick={() => setOpen(isOpen ? null : r.id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setOpen(isOpen ? null : r.id);
                            }
                          }}
                          tabIndex={0}
                          aria-expanded={isOpen}
                        >
                          <td className="p-3 font-semibold">{r.company}</td>
                          <td className="p-3">
                            {r.priority && (
                              <span
                                className={
                                  "whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium " +
                                  (PILL[r.priority] ?? PILL["low"])
                                }
                              >
                                {PRIORITY_LABEL[r.priority] ?? r.priority}
                              </span>
                            )}
                          </td>
                          <td className="hidden p-3 md:table-cell">{r.city}</td>
                          <td className="hidden p-3 md:table-cell">{r.niche}</td>
                          <td className="hidden max-w-[180px] truncate p-3 md:table-cell">
                            {bestContact(r.crm_contacts)}
                          </td>
                          <td
                            className={
                              "p-3 whitespace-nowrap " +
                              (label === NO_TOUCH ? "text-muted-foreground" : "")
                            }
                          >
                            {label}
                          </td>
                        </tr>
                        {isOpen && (
                          <tr className="border-b border-border bg-muted/30">
                            <td colSpan={6} className="space-y-4 p-4">
                              <div className="flex flex-wrap gap-2 md:hidden text-xs">
                                {[r.city, r.niche].filter(Boolean).map((v) => (
                                  <span
                                    key={v}
                                    className="rounded-full border border-border px-2 py-0.5"
                                  >
                                    {v}
                                  </span>
                                ))}
                              </div>
                              {r.hook && (
                                <p className="max-w-[65ch] whitespace-pre-line text-base leading-relaxed">
                                  {r.hook}
                                </p>
                              )}
                              <div className="space-y-3">
                                {r.crm_contacts.length ? (
                                  r.crm_contacts.map((c, i) => (
                                    <div key={i} className="space-y-0.5">
                                      {c.person && <div className="font-medium">{c.person}</div>}
                                      {c.role && (
                                        <div className="text-muted-foreground">{c.role}</div>
                                      )}
                                      {c.email && (
                                        <div>
                                          <Copy value={c.email} />
                                        </div>
                                      )}
                                      {c.phone && (
                                        <div>
                                          <Copy value={c.phone} />
                                        </div>
                                      )}
                                    </div>
                                  ))
                                ) : (
                                  <div className="text-muted-foreground">Контактов нет</div>
                                )}
                              </div>
                              {(r.website ||
                                r.instagram ||
                                r.linkedin ||
                                contactLinks.length > 0) && (
                                <div className="flex flex-wrap gap-2">
                                  {r.website && <LinkBtn href={r.website} label="Сайт" />}
                                  {r.instagram && <LinkBtn href={r.instagram} label="Instagram" />}
                                  {r.linkedin && <LinkBtn href={r.linkedin} label="LinkedIn" />}
                                  {contactLinks.map((c, i) => (
                                    <LinkBtn
                                      key={i}
                                      href={c.channel_url!}
                                      label={c.person ? `Профиль: ${c.person}` : "Профиль"}
                                    />
                                  ))}
                                </div>
                              )}
                              <div className="text-xs text-muted-foreground">
                                {r.source && <div className="break-all">Источник: {r.source}</div>}
                                {r.created_at && (
                                  <div>
                                    Добавлено: {new Date(r.created_at).toLocaleDateString("ru-RU")}
                                  </div>
                                )}
                              </div>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </AdminShell>
  );
}
