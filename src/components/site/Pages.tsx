import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { paths, type InnerPage, type LegalKey, type Locale, type PageKey } from "@/content";
import type { PlanId } from "@/content/pricing";
import { captureUtm, RealChatAdapter } from "@/lib/chat/real";
import { ChatSection } from "../chat/ChatSection";
import { Clouds, WithPlaceholders } from "./Decor";
import { FloatingChat } from "./FloatingChat";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { ClosingBand, Contact, Faq, Footer, Formats, PriceList, Pricing } from "./Sections";
import { SiteProvider, useSite } from "./SiteContext";

function Shell({ locale, page, children }: { locale: Locale; page: PageKey; children: ReactNode }) {
  return (
    <SiteProvider locale={locale} page={page}>
      <Clouds />
      <Header />
      <div className="flex min-h-dvh flex-col">
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </div>
    </SiteProvider>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const [adapter] = useState(() => new RealChatAdapter());
  useEffect(() => captureUtm(), []);
  return (
    <Shell locale={locale} page="home">
      <Hero />
      <ChatSection adapter={adapter} />
      <FloatingChat />
      <ChatDeepLink />
    </Shell>
  );
}

const PLAN_IDS: PlanId[] = ["start_300", "monthly_1000", "monthly_3000", "monthly_5000"];

/** Handles /{locale}?plan=<id>#chat links from inner pages: preselects the plan and opens the chat. */
function ChatDeepLink() {
  const { openChat } = useSite();
  useEffect(() => {
    const url = new URL(window.location.href);
    const raw = url.searchParams.get("plan");
    const plan = PLAN_IDS.find((p) => p === raw);
    if (url.hash !== "#chat" && !plan) return;
    if (plan) history.replaceState(null, "", `${url.pathname}#chat`);
    const t = setTimeout(() => openChat(plan), 60);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

export function InnerPageView({ locale, page }: { locale: Locale; page: InnerPage }) {
  return (
    <Shell locale={locale} page={page}>
      <div className="pt-24 md:pt-28">
        {page === "formats" && <Formats level="h1" />}
        {page === "how" && <Pricing level="h1" />}
        {page === "prices" && <PriceList />}
        {page === "faq" && <Faq level="h1" />}
        {page === "contact" && <Contact level="h1" />}
      </div>
      <ClosingBand />
      <FloatingChat />
    </Shell>
  );
}

function LegalBody({ page }: { page: LegalKey }) {
  const { d, locale } = useSite();
  const c = d.legal[page];
  return (
    <article className="mx-auto max-w-[760px] px-6 pb-16 pt-32 md:pt-40">
      <p className="inline-block rounded-full border border-dashed border-violet-500 bg-mist-100 px-3 py-1 text-[13px] font-medium text-indigo-700">
        {d.legal.draft}
      </p>
      <h1 className="headline mt-6 text-[clamp(40px,6vw,80px)]">{c.title}</h1>
      {c.sections.map((s) => (
        <section key={s.h} className="mt-10 border-t border-hairline pt-6">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em]">{s.h}</h2>
          {s.p.map((p, i) => (
            <p key={i} className="mt-3 max-w-[65ch] text-[17px] text-ink">
              <WithPlaceholders text={p} />
            </p>
          ))}
        </section>
      ))}
      <Link to={paths[locale].home} className="btn-secondary mt-12">
        {d.legal.back}
      </Link>
    </article>
  );
}

export function LegalPage({ locale, page }: { locale: Locale; page: LegalKey }) {
  return (
    <Shell locale={locale} page={page}>
      <LegalBody page={page} />
    </Shell>
  );
}
