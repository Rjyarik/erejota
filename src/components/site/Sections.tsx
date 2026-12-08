import { Link } from "@tanstack/react-router";
import { ChevronDown, Linkedin, Mail, MessageCircle, Phone, Play, Send } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { paths } from "@/content";
import { estateExtras, estatePlans, formatAmount, monthlyPlans, plans } from "@/content/pricing";
import { worksByService, type Service, type Work } from "@/content/works";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { Glass, Sphere } from "./Decor";
import { homeChatHref, useSite } from "./SiteContext";
import { PropertyExamples } from "./PropertyExamples";
import { InstagramFeed } from "./InstagramFeed";
import { CinemaVideo } from "./CinemaVideo";
import { DriveTiles } from "./DriveFeed";

/* ---------- Formats ---------- */

function LazyMedia({ work }: { work: Work }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const { d } = useSite();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setVisible(true);
          track("portfolio_view", { id: work.id });
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [work.id]);
  const isVideo = /\.(mp4|webm)$/i.test(work.media);
  // Videos never autoplay: only the cover loads; the video downloads and plays on tap.
  return (
    <div ref={ref} className="soft-placeholder absolute inset-0">
      {visible && work.media && isVideo && !playing && (
        <button
          type="button"
          className="group absolute inset-0 size-full cursor-pointer"
          aria-label={d.formats.play}
          onClick={() => {
            setPlaying(true);
            track("portfolio_play", { id: work.id });
          }}
        >
          {work.cover && (
            <img
              className="size-full object-cover"
              src={work.cover}
              alt=""
              loading="lazy"
              decoding="async"
            />
          )}
          <span
            className="glass absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-ink transition-transform group-hover:scale-105"
            aria-hidden="true"
          >
            <Play className="ml-1 size-6 fill-current" />
          </span>
        </button>
      )}
      {visible && work.media && isVideo && (
        <CinemaVideo
          open={playing}
          onOpenChange={setPlaying}
          src={work.media}
          poster={work.cover || undefined}
          vertical={work.format === "9:16"}
          title={d.formats.purposes[work.purpose]}
        />
      )}
      {visible && work.media && !isVideo && (
        <img
          className="size-full object-cover"
          src={work.media}
          alt=""
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  );
}

function FormatCard({ work, className }: { work: Work; className?: string }) {
  const { d } = useSite();
  return (
    <article className={cn("flex flex-col", className)}>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-mist-100">
        {work.format === "web" && (
          <div
            className="absolute inset-x-0 top-0 z-10 flex h-8 items-center gap-1.5 bg-background/80 px-4"
            aria-hidden="true"
          >
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-2 rounded-full bg-lilac-400" />
            ))}
          </div>
        )}
        <LazyMedia work={work} />
        <span className="glass absolute bottom-3 left-3 z-10 rounded-[16px] px-3 py-1 text-[12px] font-medium text-ink">
          {d.formats.purposes[work.purpose]}
        </span>
        <span className="sr-only">{d.formats.purposes[work.purpose]}</span>
      </div>
    </article>
  );
}

export function Formats({ level = "h2" }: { level?: "h1" | "h2" }) {
  const H = level;
  const { d } = useSite();
  const words = d.formats.marquee;
  // Only services with real media render; empty ones stay hidden.
  const ordered = (["ads", "social", "ecommerce", "presentations", "web"] as Service[]).flatMap(
    (s) => worksByService(s),
  );
  const row = (hidden: boolean) => (
    <span className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w, i) => (
        <span key={i} className="flex items-center">
          <span
            className={cn(
              "px-[0.35em]",
              i % 2 ? "font-boska" : "font-semibold tracking-[-0.035em]",
            )}
          >
            {w}
          </span>
          <span
            className="mx-[0.2em] inline-block size-[0.14em] rounded-full bg-violet-500"
            aria-hidden="true"
          />
        </span>
      ))}
    </span>
  );
  return (
    <section id="formatos" className="cloudy pb-8 pt-20 md:pb-10 md:pt-28">
      <div className="marquee overflow-hidden whitespace-nowrap text-[clamp(56px,9vw,150px)] leading-[1.1] text-ink">
        <p className="sr-only">{words.join(", ")}</p>
        <div className="marquee-track flex" aria-hidden="true">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-6">
        <H className="headline mt-16 max-w-[16ch] text-[clamp(40px,5vw,80px)]">{d.formats.h2}</H>
        <div className="no-scrollbar -mx-6 mt-12 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 md:gap-6">
          {ordered.map((w) => (
            <FormatCard
              key={w.id}
              work={w}
              className="w-[62vw] max-w-[320px] shrink-0 snap-start md:w-[300px]"
            />
          ))}
          <DriveTiles />
        </div>
        <PropertyExamples />
        <InstagramFeed />
      </div>
    </section>
  );
}

/* ---------- Pricing + steps ---------- */

export function Pricing({ level = "h2" }: { level?: "h1" | "h2" }) {
  const { d, openChat } = useSite();
  const H = level;
  return (
    <section id="como-trabajamos" className="cloudy mx-auto max-w-[1440px] px-6 py-20 md:py-28">
      <H className="headline max-w-[18ch] text-[clamp(40px,5vw,80px)]">{d.pricing.h2}</H>

      <div className="relative mt-12">
        <Sphere className="-right-4 -top-10 size-28 md:right-16 md:size-40" />
        <Glass className="relative grid gap-8 p-7 md:grid-cols-[1fr_1.4fr] md:p-12">
          <div>
            <h3 className="text-[clamp(28px,3vw,44px)] font-semibold leading-[1.05] tracking-[-0.03em]">
              {d.pricing.start.name}
            </h3>
          </div>
          <div className="flex flex-col items-start justify-between gap-6">
            <p className="max-w-[60ch] text-[17px] text-ink">{d.pricing.start.text}</p>
            <button type="button" className="btn-primary" onClick={() => openChat("start_300")}>
              {d.pricing.start.cta}
            </button>
          </div>
        </Glass>
      </div>

      <h3 className="mt-20 text-[clamp(26px,2.6vw,36px)] font-semibold tracking-[-0.025em]">
        {d.pricing.monthly_title}
      </h3>
      <ul className="mt-8 border-t border-hairline">
        {monthlyPlans.map((p) => {
          const c = d.pricing[p.key as "m1000" | "m3000" | "m5000"];
          return (
            <li
              key={p.id}
              className="grid gap-4 border-b border-hairline py-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)_minmax(0,1fr)] md:items-baseline md:gap-8"
            >
              <h4 className="text-[20px] font-semibold tracking-[-0.02em]">{c.name}</h4>
              <p className="max-w-[60ch] text-[16px] text-muted-foreground">{c.text}</p>
              <button
                type="button"
                onClick={() => openChat(p.id)}
                className="inline-flex min-h-11 items-center justify-self-start text-[15px] font-medium text-ink underline decoration-violet-500 decoration-2 underline-offset-[6px] hover:text-indigo-700 md:justify-self-end"
              >
                {c.cta} →
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 max-w-[80ch] text-[14px] text-muted-foreground">{d.pricing.conditions}</p>

      <h3 className="mt-24 text-[clamp(26px,2.6vw,36px)] font-semibold tracking-[-0.025em]">
        {d.steps.h3}
      </h3>
      <ol className="mt-8 border-t border-hairline">
        {d.steps.items.map((s, i) => (
          <li
            key={i}
            className="grid gap-3 border-b border-hairline py-8 md:grid-cols-[120px_1fr_2fr] md:gap-8"
          >
            <span className="text-[15px] font-medium text-violet-500 tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h4 className="text-[22px] font-semibold tracking-[-0.02em]">{s.title}</h4>
            <p className="max-w-[60ch] text-[16px] text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- FAQ ---------- */

export function Faq({ level = "h2" }: { level?: "h1" | "h2" }) {
  const { d, locale } = useSite();
  const H = level;
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <section id="faq" className="cloudy mx-auto max-w-[1100px] px-6 py-20 md:py-28">
      <H className="headline text-[clamp(40px,5vw,80px)]">{d.faq.h2}</H>
      <div className="mt-12 border-t border-hairline">
        {d.faq.items.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="border-b border-hairline">
              <h3>
                <button
                  type="button"
                  id={`${base}-q${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${base}-a${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-[18px] font-medium tracking-[-0.01em] md:text-[20px]"
                >
                  {f.q}
                  <ChevronDown
                    className={cn(
                      "size-5 shrink-0 text-violet-500 transition-transform",
                      isOpen && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <div
                id={`${base}-a${i}`}
                role="region"
                aria-labelledby={`${base}-q${i}`}
                hidden={!isOpen}
              >
                <p className="max-w-[65ch] pb-4 text-[16px] text-muted-foreground">{f.a}</p>
                {f.links.length > 0 && (
                  <div className="flex flex-wrap gap-2 pb-6">
                    {f.links.map((page) => (
                      <Link
                        key={page}
                        to={paths[locale][page as FaqPage] as string as never}
                        className="inline-flex min-h-11 items-center rounded-full border border-hairline px-4 text-[14px] font-medium text-indigo-700 hover:bg-mist-100"
                      >
                        {d.nav[page === "how" ? "pricing" : (page as Exclude<FaqPage, "how">)]} →
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

type FaqPage = "prices" | "formats" | "how" | "contact";

/* ---------- Contact + footer ---------- */

export function Contact({ level = "h2" }: { level?: "h1" | "h2" }) {
  const { d, openChat } = useSite();
  const H = level;
  return (
    <section className="mx-auto max-w-[1100px] px-6 py-16 md:py-24">
      <H className="headline text-[clamp(36px,4vw,64px)]">{d.contact.h2}</H>
      <p className="mt-5 text-[18px]">{d.contact.text}</p>
      <div className="mt-8 flex flex-col items-start gap-3">
        <a
          href={`mailto:${d.contact.email}`}
          className="inline-flex min-h-11 max-w-full items-center gap-3 text-[20px] font-medium underline decoration-violet-500 underline-offset-4 hover:text-indigo-700"
        >
          <Mail className="size-5 shrink-0" aria-hidden="true" />
          <span className="break-all">{d.contact.email}</span>
        </a>
        <a
          href={`tel:${d.contact.phone}`}
          className="inline-flex min-h-11 items-center gap-3 text-[20px] font-medium underline decoration-violet-500 underline-offset-4 hover:text-indigo-700"
        >
          <Phone className="size-5 shrink-0" aria-hidden="true" />
          {d.contact.phone}
        </a>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={`https://wa.me/${d.contact.phone.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary gap-2"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          {d.contact.whatsapp_label}
        </a>
        <a
          href={`https://t.me/${d.contact.telegram}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary gap-2"
        >
          <Send className="size-5" aria-hidden="true" />
          {d.contact.telegram_label}
        </a>
        <a
          href={d.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary gap-2"
        >
          <Linkedin className="size-5" aria-hidden="true" />
          {d.contact.linkedin_label}
        </a>
      </div>
      <button type="button" className="btn-secondary mt-8" onClick={() => openChat()}>
        {d.contact.cta}
      </button>
      <InstagramFeed className="mt-16" />
    </section>
  );
}

/** Big closing statement with the primary button, used at the end of inner pages. */
export function ClosingBand() {
  const { d, openChat } = useSite();
  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-8 pt-10 md:pt-12">
      <div className="relative">
        <p className="headline relative z-10 text-[clamp(56px,10vw,170px)]">
          {d.footer.statement_prefix}{" "}
          <span className="font-boska text-indigo-700">{d.footer.statement_italic}</span>.
        </p>
        <Sphere className="-top-6 right-0 size-24 md:right-[6%] md:top-0 md:size-48" />
      </div>
      <button type="button" className="btn-primary mt-10" onClick={() => openChat("start_300")}>
        {d.footer.cta}
      </button>
    </section>
  );
}

export function Footer() {
  const { d, locale } = useSite();
  const legal = [
    paths[locale].notice,
    paths[locale].privacy,
    paths[locale].cookies,
    paths[locale].terms,
  ];
  return (
    <footer className="mx-auto max-w-[1440px] border-t border-hairline px-6 py-3">
      <div className="flex flex-col items-center gap-y-2 text-center md:flex-row md:justify-between md:text-left">
        <p className="relative z-10 text-[12px] text-muted-foreground">{d.footer.copyright}</p>
        <nav
          aria-label="Legal"
          className="-my-[13px] flex flex-wrap items-center justify-center md:justify-end"
        >
          {d.footer.legal.map((l, i) => (
            <span key={l} className="flex items-center">
              {i > 0 && (
                <span aria-hidden="true" className="px-[6px] text-[12px] text-hairline">
                  ·
                </span>
              )}
              <Link
                to={legal[i] ?? paths[locale].home}
                className="inline-flex items-center py-[13px] text-[12px] text-muted-foreground hover:text-ink"
              >
                {l}
              </Link>
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}

/* ---------- Price list page ---------- */

export function PriceList() {
  const { d, locale } = useSite();
  const c = d.prices;
  return (
    <section id="precios" className="cloudy mx-auto max-w-[1440px] px-6 py-20 md:py-28">
      <h1 className="headline max-w-[18ch] text-[clamp(40px,5vw,80px)]">{c.h1}</h1>
      <p className="mt-6 max-w-[60ch] text-[17px] text-muted-foreground">{c.lead}</p>
      <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {plans.map((p) => {
          const pc = c.plans[p.key];
          const featured = p.id === "monthly_1000";
          return (
            <li key={p.id} className="flex">
              <Glass
                className={cn(
                  "relative flex w-full flex-col p-7",
                  featured && "ring-2 ring-indigo-700",
                )}
              >
                {featured && (
                  <span className="absolute right-5 top-5 rounded-full bg-indigo-700 px-3 py-1 text-[12px] font-medium text-primary-foreground">
                    {c.popular}
                  </span>
                )}
                <h2 className="pr-24 text-[22px] font-semibold tracking-[-0.02em]">{pc.name}</h2>
                <p className="mt-1 text-[15px] text-muted-foreground">{pc.tagline}</p>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="text-[40px] font-semibold tracking-[-0.03em]">
                    {formatAmount(p.amount, locale)}
                  </span>
                  <span className="text-[15px] text-muted-foreground">
                    {p.billing === "monthly" ? c.month : c.once}
                  </span>
                </p>
                <ul className="mt-6 flex-1 border-t border-hairline">
                  {pc.items.map((it, i) => (
                    <li key={i} className="border-b border-hairline py-3 text-[15px] text-ink">
                      {it}
                    </li>
                  ))}
                </ul>
                <a
                  href={homeChatHref(locale, p.id)}
                  className={cn("mt-6 self-start", featured ? "btn-primary" : "btn-secondary")}
                >
                  {c.cta}
                </a>
              </Glass>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 max-w-[80ch] text-[14px] text-muted-foreground">{c.note}</p>
      <h2 className="headline mt-24 text-[clamp(32px,4vw,60px)]">{c.estate.h2}</h2>
      <p className="mt-4 max-w-[60ch] text-[17px] text-muted-foreground">{c.estate.lead}</p>
      <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {estatePlans.map((p) => {
          const pc = c.estate.plans[p.key];
          return (
            <li key={p.key} className="flex">
              <Glass className="flex w-full flex-col p-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{pc.name}</h3>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="text-[36px] font-semibold tracking-[-0.03em]">
                    {formatAmount(p.amount, locale)}
                  </span>
                  <span className="text-[15px] text-muted-foreground">
                    {p.billing === "monthly" ? c.month : c.once}
                  </span>
                </p>
                <ul className="mt-5 flex-1 border-t border-hairline">
                  {pc.items.map((it, i) => (
                    <li key={i} className="border-b border-hairline py-3 text-[15px] text-ink">
                      {it}
                    </li>
                  ))}
                </ul>
                <a href={homeChatHref(locale)} className="btn-secondary mt-6 self-start">
                  {c.cta}
                </a>
              </Glass>
            </li>
          );
        })}
      </ul>
      <h3 className="mt-16 text-[26px] font-semibold tracking-[-0.02em]">{c.estate.extras_h}</h3>
      <ul className="mt-6 grid gap-x-10 border-t border-hairline md:grid-cols-2">
        {estateExtras.map((x) => {
          const xc = c.estate.extras[x.key];
          return (
            <li
              key={x.key}
              className="flex items-start justify-between gap-6 border-b border-hairline py-4"
            >
              <div>
                <p className="text-[17px] font-medium text-ink">{xc.name}</p>
                <p className="mt-1 text-[14px] text-muted-foreground">{xc.note}</p>
              </div>
              <span className="shrink-0 text-[17px] font-semibold">
                {x.amount ? formatAmount(x.amount, locale) : c.estate.on_request}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
