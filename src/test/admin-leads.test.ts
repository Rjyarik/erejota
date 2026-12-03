import { describe, it, expect } from "vitest";
import { bestContact, sortLeads, touchLabel, withScheme, type LeadContact } from "@/lib/admin/leads";

const c = (p: Partial<LeadContact>): LeadContact => ({ person: null, role: null, email: null, phone: null, channel_url: null, created_at: null, ...p });

describe("leads rules", () => {
  it("orders high, mid, low then company A-Z", () => {
    const out = sortLeads([
      { company: "B", priority: "low" }, { company: "Z", priority: "high" },
      { company: "A", priority: "mid" }, { company: "C", priority: "high" },
    ]).map((r) => r.company);
    expect(out).toEqual(["C", "Z", "A", "B"]);
  });
  it("best contact: email, else phone, else dash, with +N", () => {
    expect(bestContact([c({ email: "a@x.es", phone: "1" })])).toBe("a@x.es");
    expect(bestContact([c({ phone: "+34 1" }), c({}), c({})])).toBe("+34 1 +2");
    expect(bestContact([])).toBe("—");
  });
  it("touch labels", () => {
    expect(touchLabel("queued")).toBe("не написано");
    expect(touchLabel("yes")).toBe("сказали «да»");
    expect(touchLabel(undefined)).toBe("нет касания");
  });
  it("adds https to bare domains only", () => {
    expect(withScheme("luminaproperties.es")).toBe("https://luminaproperties.es");
    expect(withScheme("http://a.es")).toBe("http://a.es");
  });
});
