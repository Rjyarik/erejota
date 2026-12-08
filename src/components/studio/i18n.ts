import type { Locale } from "@/content";
import de from "./i18n/de.json";
import en from "./i18n/en.json";
import fr from "./i18n/fr.json";
import it from "./i18n/it.json";
import ru from "./i18n/ru.json";
import type { Tr } from "./dc";

// The studio pages are written in Spanish; these files map each Spanish string to its translation.
// Strings that are missing stay in Spanish (letters, language codes, greetings and brand names on purpose).
const DICTS: Record<Exclude<Locale, "es">, Record<string, string>> = { en, de, fr, it, ru };

const cache = new Map<Locale, Tr>();

/** Translator for a locale; the same function object per locale (the generated logic is cached by it). */
export function studioT(locale: Locale): Tr {
  let t = cache.get(locale);
  if (!t) {
    const d = locale === "es" ? null : DICTS[locale];
    t = d ? (s: string) => d[s] ?? s : (s: string) => s;
    cache.set(locale, t);
  }
  return t;
}
