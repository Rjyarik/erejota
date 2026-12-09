import type { ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

const SOON = ["Контент", "Отчёт"];

export function AdminShell({ email, children }: { email: string; children: ReactNode }) {
  const navigate = useNavigate();
  const path = useRouterState({ select: (s) => s.location.pathname });
  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/admin/login", replace: true });
  }
  const tab = (active: boolean) =>
    "whitespace-nowrap px-3 py-3 text-sm " + (active ? "border-b-2 border-primary font-semibold" : "text-foreground");
  const onCompanies = path.startsWith("/admin/companies");
  const onLeads = path.startsWith("/admin/leads");
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[720px] px-4 pb-16 pt-5">
        <header className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold tracking-tight">ERRE JOTA · админка</span>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="hidden truncate sm:inline">{email}</span>
            <button onClick={signOut} className="min-h-11 rounded-full border border-border px-4 text-foreground">
              Выйти
            </button>
          </div>
        </header>
        <nav className="mt-4 flex gap-1 overflow-x-auto border-b border-border" aria-label="Разделы админки">
          <Link to="/admin" aria-current={!onCompanies && !onLeads ? "page" : undefined} className={tab(!onCompanies && !onLeads)}>
            Очередь
          </Link>
          <Link to="/admin/companies" aria-current={onCompanies ? "page" : undefined} className={tab(onCompanies)}>
            Компании
          </Link>
          <Link to="/admin/leads" aria-current={onLeads ? "page" : undefined} className={tab(onLeads)}>
            Лиды
          </Link>
          {SOON.map((l) => (
            <span key={l} aria-disabled title="Скоро" className="whitespace-nowrap px-3 py-3 text-sm text-muted-foreground opacity-60">
              {l}
            </span>
          ))}
        </nav>
        {children}
      </div>
    </div>
  );
}
