import { describe, expect, it } from "vitest";
import { buildSystemPrompt } from "@/lib/chat/server/prompt";
import { es } from "@/content/es";
import { en } from "@/content/en";
import { estatePlans } from "@/content/pricing";

describe("pricing packages", () => {
  const p = buildSystemPrompt("es", null);
  it("starter video total is 1 min 30 s", () => expect(p).toContain("1 min 30 s"));
  it("1000 plan has up to 5 min video", () => expect(p).toMatch(/1\.000 €\/month[^]*?up to 5 min/));
  it("3000 plan has up to 20 min video", () =>
    expect(p).toMatch(/3\.000 €\/month[^]*?up to 20 min/));
  it("starter alternatives: 20 images, 10-page deck", () => {
    expect(p).toContain("20 product images");
    expect(p).toContain("10-page presentation");
  });
  it("all-inclusive 5000 package matches the pricing page", () =>
    expect(p).toMatch(/5\.000 €\/month[^]*?marketing and social media team/));
  it("no services the studio dropped", () =>
    expect(p).not.toMatch(/drone-free aerial|podcast \d/i));
  it("real estate prices 150/350/690/1290", () => {
    expect(estatePlans.map((x) => x.amount)).toEqual([150, 350, 690, 1290]);
    expect(p).toContain("Luxury Signature 1.290 €/month");
    expect(p).toContain("360° virtual tour");
  });
  it("both locales have the same real estate keys", () => {
    expect(Object.keys(es.prices.estate.extras)).toEqual(Object.keys(en.prices.estate.extras));
  });
});
