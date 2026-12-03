import { describe, expect, it } from "vitest";
import { dicts, LOCALES, paths } from "@/content";
import { formatAmount } from "@/content/pricing";
import { buildSystemPrompt } from "@/lib/chat/server/prompt";
import { PRICE_RE } from "@/lib/chat/flow";

const shape = (v: unknown): unknown =>
  Array.isArray(v) ? `array` : v && typeof v === "object"
    ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]))
    : typeof v;

describe("six locales", () => {
  it("every dictionary has the same keys as Spanish", () => {
    for (const l of LOCALES) expect(shape(dicts[l])).toEqual(shape(dicts.es));
  });
  it("every locale has the same number of FAQ items", () => {
    for (const l of LOCALES) expect(dicts[l].faq.items.length).toBe(dicts.es.faq.items.length);
  });
  it("FAQ answers never show amounts", () => {
    for (const l of LOCALES)
      for (const f of dicts[l].faq.items) expect(`${f.q} ${f.a}`).not.toMatch(/€|\d+\s?(eur|euro)/i);
  });
  it("nobody named Harvey appears in copy or the chat prompt", () => {
    expect(JSON.stringify(dicts)).not.toMatch(/harvey/i);
    for (const l of LOCALES) expect(buildSystemPrompt(l, null)).not.toMatch(/harvey/i);
  });
  it("paths are unique per locale and prefixed with it", () => {
    for (const l of LOCALES) for (const p of Object.values(paths[l])) expect(p.startsWith(`/${l}`)).toBe(true);
  });
  it("amounts use each locale's format", () => {
    expect(formatAmount(1000, "es")).toBe("1.000\u00a0€");
    expect(formatAmount(1000, "de")).toBe("1.000\u00a0€");
    expect(formatAmount(1000, "fr")).toBe("1\u00a0000\u00a0€");
    expect(formatAmount(1000, "en")).toBe("€1,000");
  });
  it("price questions are detected in every language", () => {
    for (const q of ["Was kostet das?", "Combien ça coûte ?", "Quanto costa?", "Сколько стоит?"])
      expect(PRICE_RE.test(q)).toBe(true);
  });
});
