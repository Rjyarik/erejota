import { de } from "./de";
import { en } from "./en";
import { es, type Dict } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { LOCALES, OG_LOCALE, type Locale } from "./locales";
import { ru } from "./ru";

/** Absolute logo URL for social previews (og:image / twitter:image). */
const OG_IMAGE = "https://erre-jota.com/og-rj.jpg?v=3";

export type { Dict, Locale };
export { LOCALES };

export const dicts: Record<Locale, Dict> = { es, en, de, fr, it, ru };
export const getDict = (l: Locale) => dicts[l];

export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));

export type PageKey =
  | "home"
  | "formats"
  | "how"
  | "prices"
  | "faq"
  | "contact"
  | "notice"
  | "privacy"
  | "cookies"
  | "terms";
export type InnerPage = "formats" | "how" | "prices" | "faq" | "contact";
export type LegalKey = "notice" | "privacy" | "cookies" | "terms";
export const innerPages: InnerPage[] = ["prices"];
export const isLegal = (p: PageKey): p is LegalKey =>
  p === "notice" || p === "privacy" || p === "cookies" || p === "terms";

export const paths = {
  es: {
    home: "/es",
    formats: "/es/formatos",
    how: "/es/como-trabajamos",
    prices: "/es/precios",
    faq: "/es/preguntas-frecuentes",
    contact: "/es/contacto",
    notice: "/es/aviso-legal",
    privacy: "/es/privacidad",
    cookies: "/es/cookies",
    terms: "/es/condiciones",
  },
  en: {
    home: "/en",
    formats: "/en/formats",
    how: "/en/how-we-work",
    prices: "/en/pricing",
    faq: "/en/faq",
    contact: "/en/contact",
    notice: "/en/legal-notice",
    privacy: "/en/privacy",
    cookies: "/en/cookies",
    terms: "/en/terms",
  },
  de: {
    home: "/de",
    formats: "/de/formate",
    how: "/de/so-arbeiten-wir",
    prices: "/de/preise",
    faq: "/de/faq",
    contact: "/de/kontakt",
    notice: "/de/impressum",
    privacy: "/de/datenschutz",
    cookies: "/de/cookies",
    terms: "/de/agb",
  },
  fr: {
    home: "/fr",
    formats: "/fr/formats",
    how: "/fr/comment-nous-travaillons",
    prices: "/fr/tarifs",
    faq: "/fr/questions-frequentes",
    contact: "/fr/contact",
    notice: "/fr/mentions-legales",
    privacy: "/fr/confidentialite",
    cookies: "/fr/cookies",
    terms: "/fr/conditions",
  },
  it: {
    home: "/it",
    formats: "/it/formati",
    how: "/it/come-lavoriamo",
    prices: "/it/prezzi",
    faq: "/it/domande-frequenti",
    contact: "/it/contatti",
    notice: "/it/note-legali",
    privacy: "/it/privacy",
    cookies: "/it/cookie",
    terms: "/it/condizioni",
  },
  ru: {
    home: "/ru",
    formats: "/ru/formaty",
    how: "/ru/kak-my-rabotaem",
    prices: "/ru/ceny",
    faq: "/ru/voprosy",
    contact: "/ru/kontakty",
    notice: "/ru/pravovaya-informaciya",
    privacy: "/ru/konfidencialnost",
    cookies: "/ru/cookies",
    terms: "/ru/usloviya",
  },
} as const satisfies Record<Locale, Record<PageKey, string>>;

export const localeFromPath = (p: string): Locale =>
  LOCALES.find((l) => p === `/${l}` || p.startsWith(`/${l}/`)) ?? "es";

export function pageKeyFromPath(p: string): PageKey {
  const l = localeFromPath(p);
  const clean = p.replace(/\/$/, "") || "/";
  const hit = (Object.keys(paths[l]) as PageKey[]).find((k) => paths[l][k] === (clean as string));
  return hit ?? "home";
}

/** Per-locale head metadata with hreflang alternates. */
export function pageHead(locale: Locale, page: PageKey) {
  const d = getDict(locale);
  const title =
    page === "home"
      ? d.meta.title
      : isLegal(page)
        ? `${d.legal[page].title} | ERRE JOTA`
        : d.pages[page].title;
  const description =
    page === "home"
      ? d.meta.description
      : isLegal(page)
        ? d.legal[page].description
        : d.pages[page].description;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:site_name", content: "ERRE JOTA" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: OG_LOCALE[locale] },
      { name: "twitter:card", content: "summary" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:image", content: OG_IMAGE },
      { property: "og:url", content: paths[locale][page] },
      ...(isLegal(page) ? [{ name: "robots", content: "noindex" }] : []),
    ],
    links: [
      { rel: "canonical", href: paths[locale][page] },
      ...LOCALES.map((l) => ({ rel: "alternate", hrefLang: l, href: paths[l][page] })),
      { rel: "alternate", hrefLang: "x-default", href: paths.es[page] },
    ],
  };
}

/** FAQPage structured data for a locale. */
export function faqJsonLd(locale: Locale) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: getDict(locale).faq.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: [
            f.a,
            ...f.links.map(
              (p) =>
                `https://erejotta.tech${paths[locale][p as "prices" | "formats" | "how" | "contact"]}`,
            ),
          ].join(" "),
        },
      })),
    }),
  };
}
