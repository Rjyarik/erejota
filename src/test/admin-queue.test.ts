import { describe, it, expect } from "vitest";
import { groupOf, actionsFor, isAllowedEmail, type QueueTouch } from "@/lib/admin/queue";

const t = (p: Partial<QueueTouch>): QueueTouch => ({ id: "1", status: "queued", contacted_at: null, reminded_at: null, answered_at: null, ...p });
const today = "2026-11-12";

describe("admin queue rules", () => {
  it("sent 2+ days ago is due for reminder", () => {
    expect(groupOf(t({ status: "sent", contacted_at: "2026-11-10" }), today)).toBe("due");
  });
  it("sent 1 day ago is still waiting", () => {
    expect(groupOf(t({ status: "sent", contacted_at: "2026-11-11" }), today)).toBe("waiting");
  });
  it("reminded 2+ days ago is due again", () => {
    expect(groupOf(t({ status: "reminded", reminded_at: "2026-11-09" }), today)).toBe("due");
  });
  it("queued is 'write now', answers are closed", () => {
    expect(groupOf(t({ status: "queued" }), today)).toBe("queued");
    for (const s of ["yes", "question", "no", "silent"] as const) expect(groupOf(t({ status: s }), today)).toBe("closed");
  });
  it("'Написал' marks sent with today's date", () => {
    expect(actionsFor("queued", today)[0]).toEqual({ label: "Написал", patch: { status: "sent", contacted_at: today } });
  });
  it("only the two team emails are allowed", () => {
    expect(isAllowedEmail("RJYarik@gmail.com")).toBe(true);
    expect(isAllowedEmail("rauryuco@gmail.com")).toBe(true);
    expect(isAllowedEmail("someone@gmail.com")).toBe(false);
  });
});
