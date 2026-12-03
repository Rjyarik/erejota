import type { Purpose } from "@/content/works";

/**
 * What a Drive file was made for, read from its folder and file name.
 * Pure and browser-safe so it can be tested without the Drive API.
 */
export const drivePurpose = (path: string): Purpose => {
  const p = path
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const has = (...words: string[]) => words.some((w) => p.includes(w));
  if (has("real estate", "inmobiliar", "estate", "propuesta", "presentacion", "pitch", "keller"))
    return "presentation";
  if (has("podcast", "conversacion", "talking", "entrevista", "talk ")) return "podcast";
  if (has("reel", "vertikal", "vertical", "tiktok", "shorts", "ugc", "instagram")) return "instagram";
  return "promo";
};
