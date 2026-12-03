import { describe, expect, it } from "vitest";
import { MockChatAdapter } from "@/lib/chat/mock";
import type { ChatEvent, ChatMessage } from "@/lib/chat/adapter";
import { plans } from "@/content/pricing";

async function run(a: MockChatAdapter, h: ChatMessage[], lang: "es" | "en" = "es") {
  const out: ChatEvent[] = [];
  for await (const e of a.sendMessage(h, lang, null)) out.push(e);
  return out;
}

describe("mock chat", () => {
  it("shows a work card for the first service with real media, then asks the brand", async () => {
    const a = new MockChatAdapter();
    const ev = await run(a, [{ role: "user", text: "Un anuncio" }]);
    const w = ev.find((e) => e.type === "works");
    // Only the "ads" service has real pieces, so one card is shown.
    expect(w && w.type === "works" && w.ids.length).toBe(1);
    expect(ev.some((e) => e.type === "flag" && e.flag === "question" && e.key === "brand")).toBe(
      true,
    );
  }, 10000);

  it("rejects an invalid email", async () => {
    const a = new MockChatAdapter();
    const h: ChatMessage[] = [];
    for (const t of ["Una web", "Marca", "Ana", "no-email"]) {
      h.push({ role: "user", text: t });
      await run(a, h);
    }
    const ev = await run(a, [...h, { role: "user", text: "still bad" }]);
    expect(ev.some((e) => e.type === "field" && e.key === "email")).toBe(false);
  }, 20000);
});

const texts = (ev: ChatEvent[]) => ev.flatMap((e) => (e.type === "text" ? [e.text] : [])).join(" ");

describe("mock chat prices", () => {
  it("never mentions an amount unless asked", async () => {
    const a = new MockChatAdapter();
    const ev = await run(a, [{ role: "user", text: "Un anuncio" }]);
    expect(texts(ev)).not.toMatch(/€|\d{3}/);
  }, 10000);

  it("states 300 € upfront and from 1.000 € a month when asked (ES)", async () => {
    const a = new MockChatAdapter();
    const ev = await run(a, [{ role: "user", text: "¿Cuánto cuesta?" }]);
    expect(texts(ev)).toContain("300\u00a0€");
    expect(texts(ev)).toContain("1.000\u00a0€");
  }, 10000);

  it("states €300 and from €1,000 when asked (EN), then continues the brief", async () => {
    const a = new MockChatAdapter();
    const h: ChatMessage[] = [{ role: "user", text: "A website" }];
    await run(a, h, "en");
    const ev = await run(a, [...h, { role: "user", text: "What's the price?" }], "en");
    expect(texts(ev)).toContain("€300");
    expect(texts(ev)).toContain("€1,000");
    expect(ev.some((e) => e.type === "field")).toBe(false);
    expect(ev.some((e) => e.type === "flag" && e.flag === "question" && e.key === "brand")).toBe(
      true,
    );
  }, 10000);
});

describe("pricing", () => {
  it("has three plans, 3000 € is the top", () => {
    expect(plans.map((p) => [p.id, p.amount])).toEqual([
      ["start_300", 300],
      ["monthly_1000", 1000],
      ["monthly_3000", 3000],
    ]);
  });
});
