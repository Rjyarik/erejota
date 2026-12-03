import { describe, expect, it } from "vitest";
import { checkConversation, LIMITS, normalizePlanInterest } from "@/lib/chat/rules";

const u = (text: string) => ({ role: "user" as const, text });

describe("chat limits", () => {
  it("allows up to 40 messages per conversation and refuses the 41st", () => {
    const h = Array.from({ length: 40 }, (_, i) => u(`m${i}`));
    expect(checkConversation(h)).toBeNull();
    expect(checkConversation([...h, u("one more")])).toBe("too_long");
  });
  it("refuses user input over 1,500 characters", () => {
    expect(checkConversation([u("a".repeat(1500))])).toBeNull();
    expect(checkConversation([u("a".repeat(1501))])).toBe("input_too_long");
  });
  it("caps replies at 600 output tokens and limits 20 per 10 min / 60 per day", () => {
    expect(LIMITS.maxOutputTokens).toBe(600);
    expect(LIMITS.perTenMinutes).toBe(20);
    expect(LIMITS.perDay).toBe(60);
  });
});

describe("plan interest", () => {
  it("maps chip answers in both languages", () => {
    expect(normalizePlanInterest("Una pieza para empezar")).toBe("start");
    expect(normalizePlanInterest("One piece to start")).toBe("start");
    expect(normalizePlanInterest("Colaboración mensual")).toBe("monthly");
    expect(normalizePlanInterest("Monthly collaboration")).toBe("monthly");
    expect(normalizePlanInterest("Aún no lo sé")).toBe("undecided");
    expect(normalizePlanInterest("Not sure yet")).toBe("undecided");
  });
});
