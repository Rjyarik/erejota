import { describe, expect, it } from "vitest";
import { es } from "@/content/es";
import { en } from "@/content/en";
import { agreedToBrief, DedupeText, nextField, questionFor, readAnswer } from "@/lib/chat/flow";

describe("server brief flow", () => {
  it("asks fields in the fixed order brand, name, email, website, first_product, plan_interest, project_summary", () => {
    const order: string[] = [];
    const known: Record<string, string> = {};
    for (let f = nextField(known); f; f = nextField(known)) {
      order.push(f);
      known[f] = f === "website" ? "" : "x";
    }
    expect(order).toEqual(["brand", "name", "email", "website", "first_product", "plan_interest", "project_summary"]);
  });
  it("treats a skipped website as answered", () => {
    expect(readAnswer("website", es.brief.skip)).toBe("");
    expect(nextField({ brand: "a", name: "b", email: "c@d.es", website: "" })).toBe("first_product");
  });
  it("never saves a price question as a brief answer", () => {
    expect(readAnswer("plan_interest", "¿Cuánto cuesta?")).toBeNull();
    expect(readAnswer("first_product", "how much is it")).toBeNull();
  });
  it("only saves a valid email", () => {
    expect(readAnswer("email", "es ana@barro.es.")).toBe("ana@barro.es");
    expect(readAnswer("email", "ana arroba barro")).toBeNull();
  });
  it("leaves multi-field messages to the model", () => {
    expect(readAnswer("brand", "Barro Lento, y yo soy Ana")).toBeNull();
  });
  it("uses the exact question copy and chips from the content files", () => {
    expect(questionFor("plan_interest", "es")).toEqual({
      text: es.brief.q.plan_interest,
      chips: es.brief.chips.plan_interest,
      skippable: false,
    });
    expect(questionFor("website", "en").skippable).toBe(true);
    expect(questionFor("project_summary", "en", "A landing page.").text).toContain("A landing page");
    expect(questionFor("project_summary", "en", "x").chips).toEqual([en.brief.chips.keep]);
  });
  it("detects agreement to an offered brief", () => {
    expect(agreedToBrief(es.chat.mock.starter, "Sí, vale")).toBe(true);
    expect(agreedToBrief("Hola", "sí")).toBe(false);
  });
  it("drops an identical consecutive assistant message", () => {
    let out = "";
    const d = new DedupeText((t) => (out += t));
    "Hola, te ayudo.".split("").forEach((c) => d.push(c));
    d.end();
    "Hola, te ayudo.".split("").forEach((c) => d.push(c));
    expect(d.end()).toBe("");
    expect(out).toBe("Hola, te ayudo.");
  });
});
