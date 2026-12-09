import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { getDict } from "@/content";
import { LANG_NAMES, LOCALES, type Locale } from "@/content/locales";
import { BRIEF_KEYS, type BriefKey, isEmail } from "@/lib/chat/adapter";
import {
  agreedToBrief,
  DedupeText,
  PRICE_RE,
  PriceGate,
  type Known,
  nextField,
  questionFor,
  readAnswer,
} from "@/lib/chat/flow";
import { checkConversation, LIMITS } from "@/lib/chat/rules";
import { clientIp, openRouterChat, sha256Hex } from "@/lib/chat/server/openrouter";
import { buildSystemPrompt, catalogIds, TOOLS } from "@/lib/chat/server/prompt";

const Body = z.object({
  history: z
    .array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().max(6000) }))
    .max(200),
  lang: z.enum(LOCALES),
  plan: z.enum(["start_300", "monthly_1000", "monthly_3000", "monthly_5000"]).nullable(),
  known: z.record(z.string(), z.string().max(2000)).optional(),
  shown: z.array(z.string().max(80)).max(50).optional(),
  pending: z.enum(BRIEF_KEYS).nullable().optional(),
  draft: z.string().max(2000).optional(),
  summaryShown: z.boolean().optional(),
});

type ToolCall = { id: string; name: string; args: string };
type Emit = (ev: Record<string, unknown>) => void;

const sse = (ev: Record<string, unknown>) => `data: ${JSON.stringify(ev)}\n\n`;

function oneShot(ev: Record<string, unknown>) {
  return new Response(sse(ev) + sse({ type: "done" }), {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-store" },
  });
}

type Turn = {
  known: Known;
  shown: Set<string>;
  asked: BriefKey[];
  summary: boolean;
  human: boolean;
  /** Field saves are accepted only once the brief is under way, so fields come in order. */
  acceptFields: boolean;
};

function runTool(call: ToolCall, emit: Emit, turn: Turn): string {
  let a: { ids?: unknown; field?: unknown; value?: unknown } = {};
  try {
    a = call.args ? JSON.parse(call.args) : {};
  } catch {
    return "invalid arguments";
  }
  const isField = (v: unknown): v is BriefKey =>
    typeof v === "string" && (BRIEF_KEYS as readonly string[]).includes(v);
  switch (call.name) {
    case "show_works": {
      const ok = catalogIds();
      const ids = (Array.isArray(a.ids) ? a.ids : [])
        .filter((x): x is string => typeof x === "string" && ok.has(x) && !turn.shown.has(x))
        .slice(0, 3);
      ids.forEach((x) => turn.shown.add(x));
      if (ids.length) emit({ type: "works", ids });
      return ids.length
        ? `shown: ${ids.join(", ")}`
        : "nothing new to show (already shown or unknown ids); do not call show_works again, continue with text";
    }
    case "save_brief_field": {
      if (!isField(a.field) || typeof a.value !== "string") return "invalid field";
      if (!turn.acceptFields) return "not saved yet; fields are collected during the brief";
      const v = a.value.trim().slice(0, 2000);
      if (a.field === "email" && !isEmail(v)) return "not a valid email; not saved";
      if (!v && a.field !== "website") return "empty; not saved";
      turn.known[a.field] = v;
      emit({ type: "field", key: a.field, value: v });
      return "saved";
    }
    case "ask_question":
      // The server asks brief questions itself; the model's request is only recorded.
      if (isField(a.field)) turn.asked.push(a.field);
      return "ok";
    case "show_summary":
      turn.summary = true;
      return "ok";
    case "set_age_restricted":
      emit({ type: "flag", flag: "age_restricted", value: a.value === true });
      return "ok";
    case "request_human":
      turn.human = true;
      emit({ type: "flag", flag: "human" });
      return "noted; collect brand, name and email through the brief, the team will write";
    default:
      return "unknown tool";
  }
}

/** Short non-streamed model call that drafts the project summary for the confirmation question. */
async function draftSummary(lang: Locale, history: { role: string; text: string }[], known: Known) {
  try {
    const res = await openRouterChat(
      {
        messages: [
          {
            role: "system",
            content: `Write a 1-3 sentence summary, in ${LANG_NAMES[lang]}, of what the visitor wants ERRE JOTA to make, from the conversation and the saved brief fields. Plain text, second person is not needed, no prices, no invented details, no question. Saved fields: ${JSON.stringify(known)}`,
          },
          ...history.slice(-24).map((m) => ({ role: m.role, content: m.text })),
        ],
        max_tokens: 160,
        temperature: 0.2,
      },
      "check",
    );
    const j = (await res.json()) as any;
    const t = String(j.choices?.[0]?.message?.content ?? "").trim();
    if (t) return t.slice(0, 600);
  } catch (e) {
    console.error("summary draft failed", e instanceof Error ? e.message : e);
  }
  return [known.first_product, known.brand].filter(Boolean).join(" · ");
}

/** Streams one model call, forwarding text deltas; returns tool calls and text. */
async function streamOnce(
  messages: unknown[],
  onText: (delta: string) => void,
  toolsAllowed = true,
): Promise<{ text: string; calls: ToolCall[] }> {
  const res = await openRouterChat({
    messages,
    tools: TOOLS,
    ...(toolsAllowed ? {} : { tool_choice: "none" }),
    stream: true,
    max_tokens: LIMITS.maxOutputTokens,
    temperature: 0.3,
  });
  const reader = res.body!.getReader();
  const dec = new TextDecoder();
  let buf = "";
  let text = "";
  const calls: ToolCall[] = [];
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let nl: number;
    while ((nl = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line.startsWith("data:")) continue;
      const data = line.slice(5).trim();
      if (data === "[DONE]") continue;
      let j: any;
      try {
        j = JSON.parse(data);
      } catch {
        continue;
      }
      if (j.error) throw new Error(`stream error: ${JSON.stringify(j.error).slice(0, 300)}`);
      const delta = j.choices?.[0]?.delta;
      if (!delta) continue;
      if (typeof delta.content === "string" && delta.content) {
        text += delta.content;
        onText(delta.content);
      }
      for (const tc of delta.tool_calls ?? []) {
        const i = tc.index ?? calls.length;
        calls[i] ??= { id: tc.id ?? `call_${i}`, name: "", args: "" };
        if (tc.id) calls[i].id = tc.id;
        if (tc.function?.name) calls[i].name += tc.function.name;
        if (tc.function?.arguments) calls[i].args += tc.function.arguments;
      }
    }
  }
  return { text, calls: calls.filter(Boolean) };
}

export const Route = createFileRoute("/api/public/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const raw = await request.text();
        if (raw.length > 200_000) return new Response("Too large", { status: 413 });
        let body: z.infer<typeof Body>;
        try {
          body = Body.parse(JSON.parse(raw));
        } catch {
          return new Response("Bad request", { status: 400 });
        }
        const problem = checkConversation(body.history);
        if (problem === "empty") return new Response("Bad request", { status: 400 });
        if (problem) return oneShot({ type: "error", code: "rate_limit" });

        // Rate limit per hashed IP (20 / 10 min, 60 / day), atomically in the database.
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const ipHash = await sha256Hex(
          `${process.env["RATE_LIMIT_SALT"] ?? ""}:${clientIp(request)}`,
        );
        const { data: allowed, error: rlErr } = await supabaseAdmin.rpc("chat_rate_hit", {
          _ip_hash: ipHash,
        });
        if (rlErr) console.error("rate limit check failed", rlErr.message);
        if (allowed === false) return oneShot({ type: "error", code: "rate_limit" });

        const lang = body.lang;
        const d = getDict(lang);
        const known: Known = {};
        for (const [k, v] of Object.entries(body.known ?? {}))
          if ((BRIEF_KEYS as readonly string[]).includes(k)) known[k as BriefKey] = v;
        const userText = body.history[body.history.length - 1]!.text;
        const lastAssistant =
          [...body.history].reverse().find((m) => m.role === "assistant")?.text ?? "";
        const pending = body.pending ?? null;
        let summaryShown = body.summaryShown === true;
        const startedBefore =
          Object.keys(known).length > 0 ||
          pending !== null ||
          agreedToBrief(lastAssistant, userText);

        const stream = new ReadableStream({
          async start(controller) {
            const enc = new TextEncoder();
            const emit: Emit = (ev) => controller.enqueue(enc.encode(sse(ev)));
            const dedupe = new DedupeText((t) => emit({ type: "text_delta", text: t }));
            const gate = new PriceGate(PRICE_RE.test(userText), (t) => dedupe.push(t));
            const endText = () => {
              gate.flush();
              const shown = dedupe.end();
              if (shown) emit({ type: "text_end" });
              return shown;
            };
            const turn: Turn = {
              known,
              shown: new Set(body.shown ?? []),
              asked: [],
              summary: false,
              human: false,
              acceptFields: startedBefore,
            };
            try {
              // 1. Unambiguous answer to the pending question is saved by the server first.
              let invalidEmail = false;
              if (pending && !summaryShown) {
                const v = readAnswer(pending, userText, body.draft ?? "");
                if (v !== null) {
                  known[pending] = v;
                  emit({ type: "field", key: pending, value: v });
                } else if (
                  pending === "email" &&
                  !PRICE_RE.test(userText) &&
                  !/\?\s*$/.test(userText)
                ) {
                  invalidEmail = true;
                }
              }

              const started = () =>
                startedBefore ||
                turn.human ||
                turn.asked.length > 0 ||
                Object.keys(known).length > 0;
              const next0 = nextField(known);
              const saved = Object.fromEntries(
                Object.entries(known).filter(([, v]) => v !== undefined),
              );
              const system =
                buildSystemPrompt(lang, body.plan) +
                (startedBefore
                  ? `\nThe brief is in progress. Brief fields already saved: ${JSON.stringify(saved)}. Next field: ${next0 ?? "none"}.`
                  : "") +
                "\nReminder: state prices only when the visitor's message asks about price, cost or budget.";
              const messages: any[] = [
                { role: "system", content: system },
                ...body.history.map((m) => ({ role: m.role, content: m.text })),
              ];

              let anyText = false;
              if (startedBefore && !summaryShown) {
                // 2a. Brief in progress: the server owns the questions. The model only extracts
                // fields from complex answers and answers side questions, without asking anything.
                const sideQuestion = /\?/.test(userText) || PRICE_RE.test(userText);
                const answered =
                  pending !== null && known[pending] !== undefined && !body.known?.[pending];
                if (pending !== null && !answered) {
                  const res = await openRouterChat(
                    {
                      messages: [
                        {
                          role: "system",
                          content: `${system}\nNow only extract: call save_brief_field for every brief field the visitor's last message answers (it may answer several, e.g. brand and name). The question just asked was: ${pending ?? "none"}. Do not write any text.`,
                        },
                        ...messages.slice(1),
                      ],
                      tools: TOOLS.filter((t) =>
                        ["save_brief_field", "set_age_restricted", "request_human"].includes(
                          t.function.name,
                        ),
                      ),
                      max_tokens: 300,
                      temperature: 0,
                    },
                    "check",
                  );
                  const j = (await res.json()) as any;
                  for (const tc of j.choices?.[0]?.message?.tool_calls ?? [])
                    runTool(
                      {
                        id: tc.id,
                        name: tc.function?.name ?? "",
                        args: tc.function?.arguments ?? "",
                      },
                      emit,
                      turn,
                    );
                  if (pending && known[pending] !== undefined) invalidEmail = false;
                }
                if (sideQuestion) {
                  messages[0].content = `${system}\nAnswer only the visitor's last question, in at most two short sentences. Do not ask any question and do not mention the next brief step; the website asks it right after your reply.`;
                  await streamOnce(messages, (t) => gate.push(t), false);
                  anyText = endText().length > 0;
                  invalidEmail = false;
                }
              } else {
                // 2b. Free conversation: up to 2 rounds; if a round has only tool calls, one text-only continuation.
                for (let round = 0; round < 2; round++) {
                  const toolsAllowed = round === 0;
                  const { text, calls } = await streamOnce(
                    messages,
                    (t) => gate.push(t),
                    toolsAllowed,
                  );
                  anyText ||= endText().length > 0;
                  if (!calls.length) {
                    if (anyText || !toolsAllowed) break;
                    continue;
                  }
                  messages.push({
                    role: "assistant",
                    content: text || null,
                    tool_calls: calls.map((c) => ({
                      id: c.id,
                      type: "function",
                      function: { name: c.name, arguments: c.args || "{}" },
                    })),
                  });
                  for (const c of calls)
                    messages.push({
                      role: "tool",
                      tool_call_id: c.id,
                      content: runTool(c, emit, turn),
                    });
                  if (anyText) break;
                }
              }

              // 3. Server-owned brief steps.
              const say = (text: string) => {
                if (!dedupe.isDuplicate(text)) emit({ type: "text", text });
              };
              const next = nextField(known);
              if (!summaryShown && started()) {
                if (next) {
                  if (invalidEmail && next === "email" && !anyText) say(d.chat.mock.invalid_email);
                  const draft =
                    next === "project_summary"
                      ? pending === "project_summary" && body.draft
                        ? body.draft
                        : await draftSummary(lang, body.history, known)
                      : "";
                  const q = questionFor(next, lang, draft);
                  // The model opened the brief this turn and already asked this exact field in its own words.
                  const modelAsked = !startedBefore && anyText && turn.asked.at(-1) === next;
                  if (!modelAsked) say(q.text);
                  emit({
                    type: "flag",
                    flag: "question",
                    key: next,
                    chips: q.chips,
                    skippable: q.skippable,
                    ...(draft ? { draft } : {}),
                  });
                } else {
                  if (!anyText) say(d.chat.mock.summary_ready);
                  emit({ type: "flag", flag: "summary" });
                  summaryShown = true;
                }
              } else if (!anyText && !summaryShown) {
                // Before the brief: never leave the visitor without a reply.
                say(d.chat.mock.starter);
              }
              emit({ type: "done" });
            } catch (e) {
              console.error("chat failed", e instanceof Error ? e.message : e);
              emit({ type: "error", code: "ai_unavailable" });
            } finally {
              controller.close();
            }
          },
        });
        return new Response(stream, {
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-store",
            "X-Accel-Buffering": "no",
          },
        });
      },
    },
  },
});
