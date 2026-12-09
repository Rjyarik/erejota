import yachts3Cover from "@/assets/work-yachts-3.jpg.asset.json";
import yachts3Media from "@/assets/work-yachts-3.mp4.asset.json";

export type Service = "ads" | "social" | "ecommerce" | "presentations" | "web";
export type Purpose = "instagram" | "promo" | "presentation" | "podcast";
export type WorkFormat = "16:9" | "9:16" | "1:1" | "deck" | "web";

export interface Work {
  id: string;
  slug: string;
  title_es: string;
  title_en: string;
  /** Titles for the other locales. */
  titles: Record<"de" | "fr" | "it" | "ru", string>;
  /** Always a fictional brand. */
  brand: string;
  service: Service;
  /** What the piece was made for; shown on the card. */
  purpose: Purpose;
  format: WorkFormat;
  tags: string[];
  description_es: string;
  description_en: string;
  /** Image path; empty until real files exist. */
  cover: string;
  /** Muted loop video or image path; empty until real files exist. */
  media: string;
  is_concept: true;
  /** 18+ works are never public. */
  is_18: false;
}

const work = (
  id: string,
  service: Service,
  purpose: Purpose,
  format: WorkFormat,
  title_es: string,
  title_en: string,
  titles: Work["titles"],
  media: string,
  cover: string,
): Work => ({
  id,
  slug: id,
  title_es,
  title_en,
  titles,
  brand: "Marca ficticia",
  service,
  purpose,
  format,
  tags: [service],
  description_es: "",
  description_en: "",
  cover,
  media,
  is_concept: true,
  is_18: false,
});

export const works: Work[] = [
  work(
    "concept-yachts-wide",
    "ads",
    "promo",
    "16:9",
    "Anuncio cinematográfico para charter de yates",
    "Cinematic yacht charter commercial",
    {
      de: "Kinoreifer Werbespot für Yachtcharter",
      fr: "Publicité cinématographique pour location de yachts",
      it: "Spot cinematografico per noleggio yacht",
      ru: "Кинематографичный рекламный ролик для аренды яхт",
    },
    yachts3Media.url,
    yachts3Cover.url,
  ),
];

/** Works of one service that have real media. Empty services stay hidden. */
export const worksByService = (s: Service) =>
  works.filter((w) => w.service === s && Boolean(w.media));

/** Localised work title for every site locale. */
export const workTitle = (w: Pick<Work, "title_es" | "title_en" | "titles">, locale: string) =>
  locale === "es"
    ? w.title_es
    : locale === "en"
      ? w.title_en
      : (w.titles[locale as keyof Work["titles"]] ?? w.title_en);
