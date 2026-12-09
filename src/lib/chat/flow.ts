/**
 * Deterministic brief flow used by the chat server route. Pure functions only (tested).
 * The server, not the model, decides which brief question comes next.
 */
import { dicts, fill } from "@/content/index";
import type { Locale } from "@/content/locales";
import { BRIEF_KEYS, type BriefKey, isEmail } from "./adapter";

export type Lang = Locale;
export type Known = Partial<Record<BriefKey, string>>;

export const PRICE_RE =
  /\b(precio|precios|cuesta|cuestan|cu[aá]nto|coste|costo|tarifa|presupuesto|price|prices|pricing|cost|costs|how much|rate|rates|budget|preis|preise|kosten|kostet|wie viel|angebot|prix|co[uû]t|co[uû]te|combien|tarifs?|devis|prezzo|prezzi|costa|quanto|preventivo)\b|(цен|стоим|сколько|бюджет|прайс)/i;

const dict = (lang: Lang) => dicts[lang];
const allDicts = Object.values(dicts);

/** A field counts as filled when it has a value; website also counts when skipped (""). */
export const isFilled = (known: Known, k: BriefKey) =>
  k in known && (k === "website" || (known[k] ?? "").trim().length > 0);

export const nextField = (known: Known): BriefKey | null =>
  BRIEF_KEYS.find((k) => !isFilled(known, k)) ?? null;

const AFFIRM_RE =
  /^\s*(s[ií]|vale|ok|okay|claro|venga|perfecto|adelante|de acuerdo|por favor|yes|yeah|yep|sure|let'?s|go ahead|please|sounds good|ja|gerne|klar|oui|d'accord|bien s[uû]r|s[iì]|certo|va bene|да|давай|конечно|хорошо|ок)(?=$|[\s,.!])/i;

/** True when the visitor agrees to an offer of the brief made in the previous assistant message. */
export function agreedToBrief(lastAssistant: string, userText: string) {
  return (
    /brief/i.test(lastAssistant) && /\?\s*$/.test(lastAssistant.trim()) && AFFIRM_RE.test(userText)
  );
}

const isSkip = (text: string) => {
  const t = text.trim().toLowerCase();
  return allDicts.some((d) => t === d.brief.skip.toLowerCase());
};
const isKeep = (text: string) => {
  const t = text.trim().toLowerCase().replace(/[.!]$/, "");
  return allDicts.some((d) => t === d.brief.chips.keep.toLowerCase());
};

/**
 * Reads the visitor's answer to the pending question when it is unambiguous.
 * Returns the value to save, or null when the model (or a re-ask) must handle it.
 */
export function readAnswer(pending: BriefKey, text: string, draft = ""): string | null {
  const t = text.trim();
  if (!t || PRICE_RE.test(t) || /\?\s*$/.test(t)) return null;
  switch (pending) {
    case "email": {
      const m = t.match(/[^\s@,;<>()]+@[^\s@,;<>()]+\.[^\s@,;<>()]{2,}/);
      return m && isEmail(m[0]) ? m[0].replace(/[.]+$/, "") : null;
    }
    case "website":
      if (isSkip(t)) return "";
      return t.length <= 200 && !/[,;]| y | and /i.test(t) ? t : null;
    case "brand":
    case "name":
      // Short, single answers only; longer messages may hold several fields.
      return t.length <= 40 && t.split(/\s+/).length <= 5 && !/[,;@]| y | and /i.test(t)
        ? t.replace(/[.]+$/, "")
        : null;
    case "first_product":
    case "plan_interest":
      return t.length <= 200 ? t : null;
    case "project_summary":
      if (!draft) return null;
      return isKeep(t) ? draft : `${draft} ${t}`.slice(0, 2000);
  }
}

/** Fixed question copy and chips for a field, from the locale content files. */
export function questionFor(field: BriefKey, lang: Lang, summary = "") {
  const d = dict(lang);
  const chips =
    field === "first_product" || field === "plan_interest"
      ? [...d.brief.chips[field]]
      : field === "project_summary"
        ? [d.brief.chips.keep]
        : undefined;
  const text =
    field === "project_summary"
      ? fill(d.brief.q.project_summary, { summary: summary.trim().replace(/[.\s]+$/, "") })
      : d.brief.q[field];
  return { text, chips, skippable: field === "website" };
}

/**
 * Holds streamed text while it could still turn out to repeat a message already sent in this turn,
 * so identical consecutive assistant messages are never shown.
 */
export class DedupeText {
  private sent: string[] = [];
  private buf = "";
  private flushed = false;
  constructor(private out: (delta: string) => void) {}
  private norm = (s: string) => s.replace(/\s+/g, " ").trim();
  push(delta: string) {
    this.buf += delta;
    if (this.flushed) return this.out(delta);
    const b = this.norm(this.buf);
    if (b && !this.sent.some((s) => s.startsWith(b))) {
      this.flushed = true;
      this.out(this.buf);
    }
  }
  /** Ends the current message; returns the text that was shown ("" when dropped as duplicate). */
  end(): string {
    const b = this.norm(this.buf);
    let shown = "";
    if (this.flushed) shown = b;
    else if (b && !this.sent.includes(b)) {
      this.out(this.buf);
      shown = b;
    }
    if (shown) this.sent.push(shown);
    this.buf = "";
    this.flushed = false;
    return shown;
  }
  /** True when a whole message would be a duplicate of one already sent; records it otherwise. */
  isDuplicate(text: string) {
    const b = this.norm(text);
    if (this.sent.includes(b)) return true;
    this.sent.push(b);
    return false;
  }
}

/** Matches a stated amount (euro sign, "euros" or one of the plan figures). */
export const AMOUNT_RE = /€|\beur(?:os?)?\b|\b(?:300|1[.,]000|3[.,]000|5[.,]000)\b/i;

/**
 * Passes streamed text on sentence by sentence. When the visitor did not ask about price,
 * sentences that state an amount are dropped, so prices never appear unasked.
 */
export class PriceGate {
  private buf = "";
  constructor(
    private allowPrices: boolean,
    private out: (text: string) => void,
  ) {}
  private emit(s: string) {
    if (this.allowPrices || !AMOUNT_RE.test(s)) this.out(s);
  }
  push(delta: string) {
    if (this.allowPrices) return this.out(delta);
    this.buf += delta;
    let m: RegExpMatchArray | null;
    while ((m = this.buf.match(/^[\s\S]*?(?:[.?!:](?=\s)|\n)\s*/))) {
      this.emit(m[0]);
      this.buf = this.buf.slice(m[0].length);
    }
  }
  flush() {
    if (this.buf) this.emit(this.buf);
    this.buf = "";
  }
}
