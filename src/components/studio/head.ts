import logoAsset from "@/assets/logo-erejotta.png.asset.json";
import { LOCALES, paths, type Locale } from "@/content";
import { OG_LOCALE } from "@/content/locales";

const SITE = "https://erre-jota.com";
const OG_IMAGE = `${SITE}${logoAsset.url}`;
const FONTS =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600&family=Pixelify+Sans:wght@500&display=swap";

type Page = "home" | "prices";

const META: Record<Locale, Record<Page, { title: string; description: string }>> = {
  es: {
    home: {
      title: "EreJota · Estudio creativo en València: vídeo, 3D, avatares IA y webs",
      description:
        "Contenido para promotoras, inmobiliarias, hoteles, restaurantes, yates y cualquier negocio: maquetas 3D, tours 360°, vuelos sin dron, avatares IA en 26 idiomas, webs, SEO y GEO. Un equipo y un paquete.",
    },
    prices: {
      title: "Precios · EreJota, estudio creativo en València",
      description:
        "Precios de partida sin IVA: proyecto de arranque desde 300 €, planes mensuales de contenido, paquete Todo incluido, impresos, podcast, rodaje y documental. Para inmobiliarias, desde 150 €.",
    },
  },
  en: {
    home: {
      title: "EreJota · Creative studio in València: video, 3D, AI avatars and websites",
      description:
        "Content for developers, real estate agencies, hotels, restaurants, yachts and any business: 3D models, 360° tours, drone-free flights, AI avatars in 26 languages, websites, SEO and GEO. One team, one package.",
    },
    prices: {
      title: "Pricing · EreJota, creative studio in València",
      description:
        "Starting prices excluding VAT: starter project from €300, monthly content plans, the All-inclusive package, print, podcast, shoots and documentaries. For real estate agencies, from €150.",
    },
  },
  de: {
    home: {
      title: "EreJota · Kreativstudio in València: Video, 3D, KI-Avatare und Websites",
      description:
        "Content für Bauträger, Immobilienmakler, Hotels, Restaurants, Yachten und jedes Unternehmen: 3D-Modelle, 360°-Touren, Flüge ohne Drohne, KI-Avatare in 26 Sprachen, Websites, SEO und GEO. Ein Team, ein Paket.",
    },
    prices: {
      title: "Preise · EreJota, Kreativstudio in València",
      description:
        "Einstiegspreise ohne MwSt.: Startprojekt ab 300 €, monatliche Content-Pakete, Alles-inklusive-Paket, Druck, Podcast, Dreh und Dokumentarfilm. Für Immobilienmakler ab 150 €.",
    },
  },
  fr: {
    home: {
      title: "EreJota · Studio créatif à València : vidéo, 3D, avatars IA et sites web",
      description:
        "Du contenu pour promoteurs, agences immobilières, hôtels, restaurants, yachts et toute entreprise : maquettes 3D, visites 360°, vols sans drone, avatars IA en 26 langues, sites, SEO et GEO. Une équipe, un pack.",
    },
    prices: {
      title: "Tarifs · EreJota, studio créatif à València",
      description:
        "Prix de départ hors TVA : projet de démarrage dès 300 €, formules mensuelles, pack Tout compris, imprimés, podcast, tournage et documentaire. Pour les agences immobilières, dès 150 €.",
    },
  },
  it: {
    home: {
      title: "EreJota · Studio creativo a València: video, 3D, avatar IA e siti web",
      description:
        "Contenuti per costruttori, agenzie immobiliari, hotel, ristoranti, yacht e qualsiasi attività: plastici 3D, tour 360°, voli senza drone, avatar IA in 26 lingue, siti, SEO e GEO. Un team, un pacchetto.",
    },
    prices: {
      title: "Prezzi · EreJota, studio creativo a València",
      description:
        "Prezzi di partenza IVA esclusa: progetto di avvio da 300 €, piani mensili di contenuti, pacchetto Tutto incluso, stampa, podcast, riprese e documentario. Per agenzie immobiliari da 150 €.",
    },
  },
  ru: {
    home: {
      title: "EreJota · Креативная студия в Валенсии: видео, 3D, ИИ-аватары и сайты",
      description:
        "Контент для застройщиков, риелторов, отелей, ресторанов, яхт и любого бизнеса: 3D-макеты, туры 360°, полёты без дрона, ИИ-аватары на 26 языках, сайты, SEO и GEO. Одна команда, один пакет.",
    },
    prices: {
      title: "Цены · EreJota, креативная студия в Валенсии",
      description:
        "Стартовые цены без НДС: стартовый проект от 300 €, ежемесячные тарифы на контент, пакет «Всё включено», печать, подкаст, съёмки и документальный фильм. Для риелторов — от 150 €.",
    },
  },
};

function jsonLd(locale: Locale, page: Page) {
  const m = META[locale][page];
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["Organization", "ProfessionalService"],
          "@id": `${SITE}/#org`,
          name: "EreJota",
          alternateName: ["Ere Jota", "ERE JOTA"],
          url: SITE,
          logo: OG_IMAGE,
          email: "mail@erre-jota.com",
          telephone: "+34 641 959 330",
          address: { "@type": "PostalAddress", addressLocality: "València", addressCountry: "ES" },
          areaServed: "ES",
          founder: {
            "@type": "Person",
            name: "Yaroslav Raspopov",
            sameAs: ["https://www.linkedin.com/in/rjyarik", "https://www.instagram.com/rjyarik"],
          },
          sameAs: [
            "https://www.instagram.com/erejotta.tech",
            "https://www.linkedin.com/company/erejota",
          ],
          knowsLanguage: [...LOCALES],
        },
        {
          "@type": "WebPage",
          "@id": `${SITE}${paths[locale][page]}`,
          url: `${SITE}${paths[locale][page]}`,
          name: m.title,
          description: m.description,
          inLanguage: locale,
          isPartOf: { "@id": `${SITE}/#org` },
        },
      ],
    }),
  };
}

/** Head tags for the studio pages: title, description, canonical, hreflang, Open Graph and structured data. */
export function studioHead(locale: Locale, page: Page) {
  const m = META[locale][page];
  return {
    meta: [
      { title: m.title },
      { name: "description", content: m.description },
      { name: "theme-color", content: "#07080a" },
      { property: "og:title", content: m.title },
      { property: "og:description", content: m.description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: OG_LOCALE[locale] },
      { property: "og:url", content: `${SITE}${paths[locale][page]}` },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: `${SITE}${paths[locale][page]}` },
      ...LOCALES.map((l) => ({ rel: "alternate", hrefLang: l, href: `${SITE}${paths[l][page]}` })),
      { rel: "alternate", hrefLang: "x-default", href: `${SITE}${paths.es[page]}` },
      { rel: "stylesheet", href: FONTS },
    ],
    scripts: [jsonLd(locale, page)],
  };
}
