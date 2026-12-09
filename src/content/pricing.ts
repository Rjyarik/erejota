import type { Locale } from "./locales";
import type { Dict } from "./es";

export type PlanId = "start_300" | "monthly_1000" | "monthly_3000" | "monthly_5000";

export interface Plan {
  id: PlanId;
  amount: number;
  billing: "one_off" | "monthly";
  key: "start" | "m1000" | "m3000" | "m5000";
}

export const plans: Plan[] = [
  { id: "start_300", amount: 300, billing: "one_off", key: "start" },
  { id: "monthly_1000", amount: 1000, billing: "monthly", key: "m1000" },
  { id: "monthly_3000", amount: 3000, billing: "monthly", key: "m3000" },
];

/** Real-estate packages (shown on the pricing page). */
export interface EstatePlan {
  key: "pilot" | "essential" | "professional" | "luxury";
  amount: number;
  billing: "one_off" | "monthly";
}
export const estatePlans: EstatePlan[] = [
  { key: "pilot", amount: 150, billing: "one_off" },
  { key: "essential", amount: 350, billing: "monthly" },
  { key: "professional", amount: 690, billing: "monthly" },
  { key: "luxury", amount: 1290, billing: "monthly" },
];
export const estateExtras = [
  { key: "tour", amount: 300 },
  { key: "avatar", amount: 300 },
  { key: "avatarVideo", amount: 180 },
  { key: "aerial", amount: 200 },
  { key: "render", amount: 0 },
  { key: "staging", amount: 150 },
  { key: "dub", amount: 50 },
  { key: "reel", amount: 50 },
  { key: "web", amount: 1000 },
] as const;

export const monthlyPlans = plans.filter((p) => p.billing === "monthly");

/** Chat-only: formatted amounts. Never render these on pages. */
export function formatAmount(amount: number, locale: Locale) {
  if (locale === "en") return `€${amount.toLocaleString("en-GB")}`;
  // es/de/it group with "."; fr/ru with a space. Fixed so 1000 always groups (es-ES does not).
  const grouped =
    locale === "fr" || locale === "ru"
      ? amount.toLocaleString("fr-FR").replace(/\s/g, "\u00a0")
      : amount.toLocaleString("de-DE");
  return `${grouped}\u00a0€`;
}

export const startAmount = 300;
export const monthlyFromAmount = 1000;

export const planName = (d: Dict, id: PlanId) => {
  const p = plans.find((x) => x.id === id)!;
  return d.pricing[p.key].name;
};
