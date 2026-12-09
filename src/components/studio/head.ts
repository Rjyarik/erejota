import logoAsset from "@/assets/logo-erejotta.png.asset.json";
import { LOCALES, paths, type Locale } from "@/content";
import { OG_LOCALE } from "@/content/locales";

const SITE = "https://erre-jota.com";
const OG_IMAGE = `${SITE}${logoAsset.url}`;
const FONTS =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600&family=Pixelify+Sans:wght@500&display=swap";

type Page = "home" | "prices" | "faq";

const META: Record<Locale, Record<Page, { title: string; description: string }>> = {
  es: {
    home: {
      title: "ErreJota · Estudio creativo en València: vídeo, 3D, avatares IA y webs",
      description:
        "Contenido para promotoras, inmobiliarias, hoteles y restaurantes: maquetas 3D, tours 360°, interiores desde el plano, avatares IA en 26 idiomas, vídeo, impresos y webs. Un equipo y un paquete.",
    },
    prices: {
      title: "Precios · ErreJota, estudio creativo en València",
      description:
        "Precios de partida sin IVA: proyecto de arranque desde 300 €, planes mensuales de contenido, paquete Todo incluido, impresos, podcast, rodaje y documental. Para inmobiliarias, desde 150 €.",
    },
    faq: {
      title: "Preguntas frecuentes · ErreJota, estudio creativo en València",
      description:
        "Precios, plazos, revisiones, derechos, redes sociales, tours 360°, renders 3D y avatares IA: respuestas claras de ErreJota, estudio creativo en València.",
    },
  },
  en: {
    home: {
      title: "ErreJota · Creative studio in València: video, 3D, AI avatars and websites",
      description:
        "Content for developers, real estate agencies, hotels and restaurants: 3D models, 360° tours, interiors from the floor plan, AI avatars in 26 languages, video, print and websites. One team, one package.",
    },
    prices: {
      title: "Pricing · ErreJota, creative studio in València",
      description:
        "Starting prices excluding VAT: starter project from €300, monthly content plans, the All-inclusive package, print, podcast, shoots and documentaries. For real estate agencies, from €150.",
    },
    faq: {
      title: "FAQ · ErreJota, creative studio in València",
      description:
        "Prices, timelines, revisions, rights, social media, 360° tours, 3D renders and AI avatars: clear answers from ErreJota, a creative studio in València.",
    },
  },
  de: {
    home: {
      title: "ErreJota · Kreativstudio in València: Video, 3D, KI-Avatare und Websites",
      description:
        "Content für Bauträger, Immobilienmakler, Hotels und Restaurants: 3D-Modelle, 360°-Touren, Innenräume aus dem Grundriss, KI-Avatare in 26 Sprachen, Video, Druck und Websites. Ein Team, ein Paket.",
    },
    prices: {
      title: "Preise · ErreJota, Kreativstudio in València",
      description:
        "Einstiegspreise ohne MwSt.: Startprojekt ab 300 €, monatliche Content-Pakete, Alles-inklusive-Paket, Druck, Podcast, Dreh und Dokumentarfilm. Für Immobilienmakler ab 150 €.",
    },
    faq: {
      title: "Häufige Fragen · ErreJota, Kreativstudio in València",
      description:
        "Preise, Fristen, Korrekturen, Rechte, Social Media, 360°-Touren, 3D-Renderings und KI-Avatare: klare Antworten von ErreJota, Kreativstudio in València.",
    },
  },
  fr: {
    home: {
      title: "ErreJota · Studio créatif à València : vidéo, 3D, avatars IA et sites web",
      description:
        "Du contenu pour promoteurs, agences immobilières, hôtels et restaurants : maquettes 3D, visites 360°, intérieurs à partir du plan, avatars IA en 26 langues, vidéo, imprimés et sites web. Une équipe, un pack.",
    },
    prices: {
      title: "Tarifs · ErreJota, studio créatif à València",
      description:
        "Prix de départ hors TVA : projet de démarrage dès 300 €, formules mensuelles, pack Tout compris, imprimés, podcast, tournage et documentaire. Pour les agences immobilières, dès 150 €.",
    },
    faq: {
      title: "Questions fréquentes · ErreJota, studio créatif à València",
      description:
        "Prix, délais, révisions, droits, réseaux sociaux, visites 360°, rendus 3D et avatars IA : les réponses claires d'ErreJota, studio créatif à València.",
    },
  },
  it: {
    home: {
      title: "ErreJota · Studio creativo a València: video, 3D, avatar IA e siti web",
      description:
        "Contenuti per costruttori, agenzie immobiliari, hotel e ristoranti: plastici 3D, tour 360°, interni dalla pianta, avatar IA in 26 lingue, video, stampa e siti web. Un team, un pacchetto.",
    },
    prices: {
      title: "Prezzi · ErreJota, studio creativo a València",
      description:
        "Prezzi di partenza IVA esclusa: progetto di avvio da 300 €, piani mensili di contenuti, pacchetto Tutto incluso, stampa, podcast, riprese e documentario. Per agenzie immobiliari da 150 €.",
    },
    faq: {
      title: "Domande frequenti · ErreJota, studio creativo a València",
      description:
        "Prezzi, tempi, revisioni, diritti, social, tour 360°, render 3D e avatar IA: risposte chiare da ErreJota, studio creativo a València.",
    },
  },
  ru: {
    home: {
      title: "ErreJota · Креативная студия в Валенсии: видео, 3D, ИИ-аватары и сайты",
      description:
        "Контент для застройщиков, риелторов, отелей и ресторанов: 3D-макеты, туры 360°, интерьеры по плану, ИИ-аватары на 26 языках, видео, печать и сайты. Одна команда, один пакет.",
    },
    prices: {
      title: "Цены · ErreJota, креативная студия в Валенсии",
      description:
        "Стартовые цены без НДС: стартовый проект от 300 €, ежемесячные тарифы на контент, пакет «Всё включено», печать, подкаст, съёмки и документальный фильм. Для риелторов — от 150 €.",
    },
    faq: {
      title: "Частые вопросы · ErreJota, креативная студия в Валенсии",
      description:
        "Цены, сроки, правки, права, соцсети, туры 360°, 3D-рендеры и ИИ-аватары: понятные ответы ErreJota, креативной студии в Валенсии.",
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
          name: "ErreJota",
          alternateName: ["ErreJota", "ErreJota"],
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
      { name: "theme-color", content: "#ffffff" },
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
