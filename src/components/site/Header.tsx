import { Link } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { innerPages, LOCALES, paths, type Dict, type InnerPage } from "@/content";
import { NATIVE_NAMES } from "@/content/locales";
import { cn } from "@/lib/utils";
import { useSite } from "./SiteContext";

export function LangSwitch({ className }: { className?: string }) {
  const { locale, page, d } = useSite();
  const [open, setOpen] = useState(false);
  return (
    <nav
      aria-label={d.nav.lang_label}
      className={cn("relative text-[13px] font-medium", className)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 uppercase tracking-wider text-ink"
      >
        <span className="sr-only">{d.nav.lang_label}: </span>
        {locale}
        <ChevronDown
          className={cn("size-3.5 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      {open && (
        <ul className="glass absolute right-0 top-full z-50 mt-1 grid min-w-40 rounded-[16px] bg-background/90! p-1.5 font-semibold">
          {LOCALES.map((l) => (
            <li key={l}>
              <Link
                to={paths[l][page] as string as never}
                hrefLang={l}
                lang={l}
                onClick={() => setOpen(false)}
                aria-current={l === locale ? "true" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-full px-3",
                  l === locale ? "font-bold text-indigo-700" : "text-ink hover:text-indigo-700",
                )}
              >
                <span className="w-6 uppercase tracking-wider">{l}</span>
                <span className="normal-case">{NATIVE_NAMES[l]}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export const navLabel = (d: Dict, k: InnerPage) =>
  ({
    formats: d.nav.formats,
    how: d.nav.pricing,
    prices: d.nav.prices,
    faq: d.nav.faq,
    contact: d.nav.contact,
  })[k];

export function Header() {
  const { d, openChat, locale, page } = useSite();
  const [menu, setMenu] = useState(false);

  const links = innerPages.map((k) => [k, navLabel(d, k)] as const);

  return (
    <header className="hero-chrome fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6">
      <div className="glass mx-auto grid h-16 max-w-[1440px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 sm:gap-4 rounded-[28px] px-3 text-ink transition-[background,box-shadow,border-color] duration-300 xl:px-5">
        <nav
          aria-label={d.nav.main_label}
          className="hidden min-w-0 items-center gap-5 justify-self-start xl:flex"
        >
          {links.map(([k, label]) => (
            <Link
              key={k}
              to={paths[locale][k] as string as never}
              aria-current={page === k ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center whitespace-nowrap text-[12.5px] font-medium uppercase tracking-[0.12em] hover:opacity-75",
                page === k && "underline decoration-violet-500 decoration-2 underline-offset-[6px]",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => openChat("start_300")}
          className="btn-secondary col-start-1 row-start-1 min-h-10 max-w-full justify-self-start whitespace-normal py-1 text-center leading-[1.1] px-[clamp(10px,3vw,16px)] text-[clamp(11px,3.1vw,13px)] xl:hidden"
        >
          {d.nav.cta}
        </button>
        <Link
          to={paths[locale].home}
          className="col-start-2 inline-flex -translate-y-[2px] items-center justify-self-center whitespace-nowrap font-display text-[clamp(26px,10vw,42px)] leading-[0.78] md:text-[clamp(30px,3.4vw,44px)]"
        >
          ERRE JOTA
        </Link>
        <div className="col-start-3 flex min-w-0 items-center justify-end justify-self-end gap-2 xl:gap-4">
          <LangSwitch className="hidden xl:flex" />
          <span className="hidden xl:contents">
            <button
              type="button"
              onClick={() => openChat("start_300")}
              className={cn("btn-secondary px-4 text-[13px] md:text-[14px]")}
            >
              {d.nav.cta}
            </button>
          </span>
          <Dialog.Root open={menu} onOpenChange={setMenu}>
            <Dialog.Trigger
              className="inline-flex size-11 items-center justify-center rounded-full xl:hidden"
              aria-label={d.nav.menu}
            >
              <Menu className="size-5" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[70] bg-indigo-900/20" />
              <Dialog.Content className="glass fixed inset-x-3 top-3 z-[71] rounded-[28px] p-5 outline-none">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="font-display text-[24px] leading-none">
                    ERRE JOTA
                  </Dialog.Title>
                  <Dialog.Close
                    className="inline-flex size-11 items-center justify-center rounded-full"
                    aria-label={d.nav.close}
                  >
                    <X className="size-5" />
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">{d.nav.menu}</Dialog.Description>
                <nav className="mt-4 flex flex-col">
                  {links.map(([k, label]) => (
                    <Link
                      key={k}
                      to={paths[locale][k] as string as never}
                      onClick={() => setMenu(false)}
                      aria-current={page === k ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center border-b border-hairline text-[22px] font-semibold tracking-tight",
                        page === k && "text-indigo-700",
                      )}
                    >
                      {label}
                    </Link>
                  ))}
                </nav>
                <LangSwitch className="mt-4" />
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
