import { fill, getDict, type Locale } from "@/content";
import {
  formatAmount,
  monthlyFromAmount,
  planName,
  startAmount,
  type PlanId,
} from "@/content/pricing";
import { worksByService, type Service } from "@/content/works";
import {
  BRIEF_KEYS,
  isEmail,
  type BriefKey,
  type ChatAdapter,
  type ChatEvent,
  type ChatMessage,
} from "./adapter";

const PRICE_RE =
  /\b(precio|precios|cuesta|cuestan|cu[aá]nto|coste|costo|tarifa|presupuesto|price|prices|pricing|cost|costs|how much|rate|rates|budget)\b/i;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function guessServices(text: string): Service[] {
  const t = text.toLowerCase();
  const order: [Service, RegExp][] = [
    ["ads", /anuncio|spot|ad\b|ads|publicidad|advert/],
    ["social", /redes|reel|tiktok|short|social|vídeo|video/],
    ["ecommerce", /foto|producto|catálogo|catalog|e-?commerce|image/],
    ["presentations", /presentaci|deck|slide/],
    ["web", /web|landing|página|site/],
  ];
  const hits = order.filter(([, r]) => r.test(t)).map(([s]) => s);
  const all: Service[] = ["ads", "social", "ecommerce", "presentations", "web"];
  // Only services that actually have a piece to show, so the cards are never empty.
  return [...new Set([...hits, ...all])]
    .filter((s) => worksByService(s).length > 0)
    .slice(0, 2);
}

/** Scripted demo flow. Keeps its own position in the brief. */
export class MockChatAdapter implements ChatAdapter {
  readonly isDemo = true;
  private step = -1; // -1 = before first message; 0..6 = waiting for BRIEF_KEYS[step]
  private answers: Partial<Record<BriefKey, string>> = {};
  private firstMessage = "";

  async *sendMessage(
    history: ChatMessage[],
    lang: Locale,
    plan: PlanId | null,
  ): AsyncIterable<ChatEvent> {
    const d = getDict(lang);
    const last =
      history
        .filter((m) => m.role === "user")
        .at(-1)
        ?.text.trim() ?? "";
    await wait(700);

    if (PRICE_RE.test(last)) {
      yield {
        type: "text",
        text: fill(d.chat.mock.price, {
          start: formatAmount(startAmount, lang),
          from: formatAmount(monthlyFromAmount, lang),
        }),
      };
      // Continue the flow: on the first message also run the intro; otherwise re-ask the pending question.
      if (this.step >= 0) {
        yield* this.ask(lang, plan);
        yield { type: "done" };
        return;
      }
    }

    if (this.step === -1) {
      this.firstMessage = last;
      yield { type: "text", text: d.chat.mock.first_reply };
      const ids = guessServices(last)
        .map((s) => worksByService(s)[0]?.id)
        .filter((id): id is string => Boolean(id));
      yield { type: "works", ids };
      await wait(500);
      yield { type: "text", text: d.chat.mock.starter };
      this.step = 0;
      yield* this.ask(lang, plan);
      yield { type: "done" };
      return;
    }

    const key = BRIEF_KEYS[this.step] as BriefKey;
    if (key === "email" && !isEmail(last)) {
      yield { type: "text", text: d.chat.mock.invalid_email };
      yield { type: "flag", flag: "question", key };
      yield { type: "done" };
      return;
    }
    let value = last === d.brief.skip ? "" : last;
    if (key === "project_summary") {
      const base = this.summaryText();
      value = last === d.brief.chips.keep ? base : `${base}. ${last}`;
    }
    this.answers[key] = value;
    yield { type: "field", key, value };
    this.step += 1;

    if (this.step >= BRIEF_KEYS.length) {
      yield { type: "text", text: d.chat.mock.summary_ready };
      yield { type: "flag", flag: "summary" };
    } else {
      yield* this.ask(lang, plan);
    }
    yield { type: "done" };
  }

  private summaryText() {
    return [this.firstMessage, this.answers.first_product, this.answers.plan_interest]
      .filter(Boolean)
      .join(" · ");
  }

  private async *ask(lang: Locale, plan: PlanId | null): AsyncIterable<ChatEvent> {
    const d = getDict(lang);
    const key = BRIEF_KEYS[this.step] as BriefKey;
    let text = d.brief.q[key];
    let chips: string[] | undefined;
    if (key === "first_product") chips = d.brief.chips.first_product;
    if (key === "plan_interest") {
      chips = plan
        ? [planName(d, plan), ...d.brief.chips.plan_interest]
        : d.brief.chips.plan_interest;
    }
    if (key === "project_summary") {
      text = fill(text, { summary: this.summaryText() });
      chips = [d.brief.chips.keep];
    }
    yield { type: "text", text };
    yield { type: "flag", flag: "question", key, chips, skippable: key === "website" };
  }

  async submitBrief(_f: unknown, _t: ChatMessage[], consent: boolean) {
    await wait(900);
    return { ok: consent };
  }
}
