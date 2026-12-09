export const LOCALES = ["es", "en", "de", "fr", "it", "ru"] as const;
export type Locale = (typeof LOCALES)[number];
export const isLocale = (v: unknown): v is Locale =>
  typeof v === "string" && (LOCALES as readonly string[]).includes(v);

/** Language names for model prompts. */
export const LANG_NAMES: Record<Locale, string> = {
  es: "Spanish",
  en: "English",
  de: "German",
  fr: "French",
  it: "Italian",
  ru: "Russian",
};
/** Native names for the language switcher. */
export const NATIVE_NAMES: Record<Locale, string> = {
  es: "Español",
  en: "English",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  ru: "Русский",
};
export const BCP47: Record<Locale, string> = {
  es: "es-ES",
  en: "en-GB",
  de: "de-DE",
  fr: "fr-FR",
  it: "it-IT",
  ru: "ru-RU",
};
export const OG_LOCALE: Record<Locale, string> = {
  es: "es_ES",
  en: "en_GB",
  de: "de_DE",
  fr: "fr_FR",
  it: "it_IT",
  ru: "ru_RU",
};
