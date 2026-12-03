import { ArrowUp, Mic, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { fill } from "@/content";
import { planName } from "@/content/pricing";
import { works } from "@/content/works";
import {
  emptyBrief,
  type BriefFields,
  type BriefKey,
  type ChatAdapter,
  type ChatMessage,
} from "@/lib/chat/adapter";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { FlyingBubbles, Glass, WithPlaceholders } from "../site/Decor";

const BUBBLES = [256, 160, 200, 120, 180];
import { useSite } from "../site/SiteContext";
import { BriefFieldsEditor, BriefFormDialog, ConsentBox, validateBrief } from "./BriefForm";
import { useSpeech } from "./useSpeech";

type UIMsg = { id: number; role: "user" | "assistant"; text?: string; works?: string[] };

/** Removes a just-finished streamed message when it repeats the assistant message right before it. */
function dropRepeat(m: UIMsg[], id: number): UIMsg[] {
  const i = m.findIndex((x) => x.id === id);
  const prev = i > 0 ? m[i - 1] : undefined;
  const cur = m[i];
  if (!cur || prev?.role !== "assistant" || !prev.text) return m;
  return prev.text.trim() === (cur.text ?? "").trim() ? m.filter((x) => x.id !== id) : m;
}
type Question = {
  key: BriefKey;
  chips?: string[] | undefined;
  skippable?: boolean | undefined;
} | null;
type ErrorKind = "ai" | "limit" | "send" | null;

const formatLabel: Record<string, string> = {
  "16:9": "16:9",
  "9:16": "9:16",
  "1:1": "1:1",
  deck: "Deck",
  web: "Web",
};

function WorkCards({ ids }: { ids: string[] }) {
  const { d } = useSite();
  return (
    <div className="grid grid-cols-2 gap-3">
      {ids.map((id) => {
        const w = works.find((x) => x.id === id);
        if (!w) return null;
        return (
          <div
            key={id}
            className="overflow-hidden rounded-[16px] border border-hairline bg-background/85"
          >
            <div className="soft-placeholder relative aspect-[4/3]">
              {w.cover && (
                <img src={w.cover} alt="" loading="lazy" className="size-full object-cover" />
              )}
              <span className="absolute left-2 top-2 rounded-full bg-background/90 px-2 py-0.5 text-[11px] font-medium text-ink">
                {d.formats.purposes[w.purpose]}
              </span>
            </div>
            <div className="p-2.5">
              <p className="text-[12px] text-muted-foreground">
                {d.formats[w.service].title} · {formatLabel[w.format]}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}


export function ChatSection({ adapter }: { adapter: ChatAdapter }) {
  const { d, locale, plan, setPlan, chatSignal, setFormOpen } = useSite();
  const nextId = useRef(1);
  const [messages, setMessages] = useState<UIMsg[]>(() => [
    { id: 0, role: "assistant", text: d.chat.greeting },
  ]);
  const [question, setQuestion] = useState<Question>(null);
  const [fields, setFields] = useState<BriefFields>(emptyBrief);
  const [answered, setAnswered] = useState<Set<BriefKey>>(new Set());
  const [summary, setSummary] = useState(false);
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState<ErrorKind>(null);
  const [input, setInput] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "ok">("idle");
  const [sheet, setSheet] = useState(false);
  const [vv, setVv] = useState<{ top: number; height: number } | null>(null);
  const sentAt = useRef<number[]>([]);
  const streamId = useRef<number | null>(null);
  const started = useRef(false);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Reset greeting text if locale changes (client navigation).
  useEffect(() => {
    setMessages((m) =>
      m.length === 1 ? [{ id: 0, role: "assistant", text: d.chat.greeting }] : m,
    );
  }, [d.chat.greeting]);

  const speech = useSpeech(locale, (t) => setInput(t));

  const isMobile = () => window.matchMedia("(max-width: 767px)").matches;

  const focusField = useCallback(() => {
    if (isMobile()) setSheet(true);
    setTimeout(() => taRef.current?.focus({ preventScroll: true }), 350);
  }, []);

  // Requests from plan buttons / CTAs.
  useEffect(() => {
    if (!chatSignal) return;
    if (isMobile()) setSheet(true);
    else sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    focusField();
  }, [chatSignal, focusField]);

  // Mobile sheet: lock body scroll and track visual viewport so the composer sits above the keyboard.
  useEffect(() => {
    if (!sheet) return;
    const view = window.visualViewport;
    const on = () =>
      setVv(
        view
          ? { top: view.offsetTop, height: view.height }
          : { top: 0, height: window.innerHeight },
      );
    on();
    view?.addEventListener("resize", on);
    view?.addEventListener("scroll", on);
    // iOS-safe scroll lock: pin the body at the current offset and restore it on close.
    const y = window.scrollY;
    const b = document.body.style;
    const prev = { position: b.position, top: b.top, width: b.width, overflow: b.overflow };
    Object.assign(b, { position: "fixed", top: `-${y}px`, width: "100%", overflow: "hidden" });
    const esc = (e: globalThis.KeyboardEvent) => e.key === "Escape" && setSheet(false);
    window.addEventListener("keydown", esc);
    // The panel moved into the portal; keep the field focused.
    requestAnimationFrame(() => taRef.current?.focus({ preventScroll: true }));
    return () => {
      view?.removeEventListener("resize", on);
      view?.removeEventListener("scroll", on);
      Object.assign(b, prev);
      window.scrollTo(0, y);
      window.removeEventListener("keydown", esc);
    };
  }, [sheet]);

  useEffect(() => {
    const el = listRef.current;
    if (el && messages.length > 1) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, summary, error, submitState]);

  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 160)}px`;
  }, [input]);

  const history = useMemo<ChatMessage[]>(
    () => messages.filter((m) => m.text).map((m) => ({ role: m.role, text: m.text! })),
    [messages],
  );

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    const now = Date.now();
    sentAt.current = sentAt.current.filter((t) => now - t < 60_000);
    if (sentAt.current.length >= 10) {
      setError("limit");
      return;
    }
    sentAt.current.push(now);
    if (speech.listening) speech.stop();
    setError(null);
    if (!started.current) {
      started.current = true;
      track("chat_first_message");
    }
    const userMsg: UIMsg = { id: nextId.current++, role: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setQuestion(null);
    setTyping(true);
    try {
      for await (const ev of adapter.sendMessage(
        [...history, { role: "user", text }],
        locale,
        plan,
      )) {
        if (ev.type === "text_delta") {
          const sid = streamId.current;
          if (sid === null) {
            const id = nextId.current++;
            streamId.current = id;
            setTyping(false);
            setMessages((m) => [...m, { id, role: "assistant", text: ev.text }]);
          } else
            setMessages((m) =>
              m.map((x) => (x.id === sid ? { ...x, text: (x.text ?? "") + ev.text } : x)),
            );
          continue;
        }
        const endedId = streamId.current;
        streamId.current = null;
        if (endedId !== null) setMessages((m) => dropRepeat(m, endedId));
        if (ev.type === "text_end") continue;
        if (ev.type === "text")
          setMessages((m) => {
            const prev = m[m.length - 1];
            if (prev?.role === "assistant" && prev.text?.trim() === ev.text.trim()) return m;
            return [...m, { id: nextId.current++, role: "assistant", text: ev.text }];
          });
        else if (ev.type === "works") {
          track("chat_works_shown", { ids: ev.ids });
          setMessages((m) => [...m, { id: nextId.current++, role: "assistant", works: ev.ids }]);
        } else if (ev.type === "field") {
          setFields((f) => ({ ...f, [ev.key]: ev.value }));
          setAnswered((s) => new Set(s).add(ev.key));
          track("brief_step", { key: ev.key });
        } else if (ev.type === "flag" && ev.flag === "question") {
          if (ev.key === "brand") track("brief_started");
          setQuestion({ key: ev.key, chips: ev.chips, skippable: ev.skippable });
        } else if (ev.type === "flag" && ev.flag === "summary") setSummary(true);
        else if (ev.type === "error") setError(ev.code === "rate_limit" ? "limit" : "ai");
      }
    } catch {
      setError("ai");
    } finally {
      streamId.current = null;
      setTyping(false);
    }
  };

  const submitBrief = async () => {
    const errs = validateBrief(fields, d.form);
    if (Object.keys(errs).length || !consent) return;
    setSubmitState("sending");
    track("lead_submit", { source: "chat", plan });
    try {
      const r = await adapter.submitBrief(fields, history, consent, {
        lang: locale,
        plan,
        source: "chat",
      });
      if (!r.ok) throw new Error("fail");
      track("lead_submit_success", { source: "chat" });
      setSubmitState("ok");
    } catch {
      setSubmitState("idle");
      setError("send");
    }
  };

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void send(input);
    }
  };

  const toggleMic = () => {
    if (speech.listening) speech.stop();
    else {
      track("chat_voice_used");
      speech.start();
    }
  };

  const userSent = messages.some((m) => m.role === "user");
  const chips = !started.current ? d.chat.chips : (question?.chips ?? []);
  const briefValid = Object.keys(validateBrief(fields, d.form)).length === 0;

  const panel = (
    <>
          {/* Header */}
          <div className="flex flex-wrap items-center gap-2 border-b border-hairline px-4 py-3 md:px-5">
            <span className="whitespace-nowrap text-[14px] font-semibold text-ink md:text-[15px]">
              {d.chat.header}
            </span>
            <span className="rounded-full bg-indigo-700 px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">
              {d.chat.badge}
            </span>
            {adapter.isDemo && (
              <span className="whitespace-nowrap rounded-full border border-hairline bg-background/80 px-2 py-0.5 text-[11px] font-medium text-ink">
                {d.chat.demo}
              </span>
            )}
            {answered.size > 0 && (
              <span className="ml-auto rounded-full bg-mist-100 px-2.5 py-0.5 text-[12px] font-medium text-indigo-700">
                {fill(d.chat.progress, { n: answered.size })}
              </span>
            )}
            {sheet && (
              <button
                type="button"
                onClick={() => setSheet(false)}
                className={cn(
                  "inline-flex size-11 items-center justify-center rounded-full",
                  answered.size === 0 && "ml-auto",
                )}
                aria-label={d.chat.close_sheet}
              >
                <X className="size-5" />
              </button>
            )}
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="flex-1 overflow-y-auto px-4 py-5 md:px-6"
            aria-live="polite"
            aria-relevant="additions"
          >
            <ul className="flex flex-col gap-3">
              {messages.map((m) => (
                <li
                  key={m.id}
                  className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
                >
                  {m.works ? (
                    <div className="w-full max-w-[420px]">
                      <WorkCards ids={m.works} />
                    </div>
                  ) : (
                    <p
                      className={cn(
                        "max-w-[85%] whitespace-pre-wrap rounded-[20px] px-4 py-2.5 text-[15px] leading-relaxed",
                        m.role === "user"
                          ? "rounded-br-md bg-indigo-700 text-primary-foreground"
                          : "rounded-bl-md bg-background/90 text-ink",
                      )}
                    >
                      {m.text}
                    </p>
                  )}
                </li>
              ))}
              {typing && (
                <li
                  className="flex items-center gap-2 text-[13px] text-muted-foreground"
                  role="status"
                >
                  <span className="flex gap-1" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="level-bar block h-2 w-2 rounded-full bg-violet-500"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </span>
                  {d.chat.typing}
                </li>
              )}
            </ul>

            {summary && (
              <div className="mt-5 rounded-[20px] border border-hairline bg-background/90 p-5">
                <h3 className="text-[18px] font-semibold">{d.chat.summary_title}</h3>
                {submitState === "ok" ? (
                  <div role="status" className="mt-3">
                    <p className="text-[15px]">{fill(d.chat.success, { email: fields.email })}</p>
                    {adapter.isDemo && (
                      <p className="mt-1 text-[13px] text-muted-foreground">{d.chat.demo_note}</p>
                    )}
                  </div>
                ) : (
                  <div className="mt-4 grid gap-4">
                    <BriefFieldsEditor fields={fields} setFields={setFields} idPrefix="cs" />
                    <ConsentBox id="cs-consent" checked={consent} onChange={setConsent} />
                    <button
                      type="button"
                      className="btn-primary justify-self-start disabled:opacity-50"
                      disabled={!consent || !briefValid || submitState === "sending"}
                      onClick={submitBrief}
                    >
                      {d.chat.submit}
                    </button>
                  </div>
                )}
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-4 rounded-[16px] border border-destructive/40 bg-background/90 p-3 text-[14px] text-ink"
              >
                <WithPlaceholders
                  text={
                    error === "ai"
                      ? d.chat.error_ai
                      : error === "limit"
                        ? d.chat.error_limit
                        : d.chat.error_send
                  }
                />
                {error !== "send" && (
                  <button
                    type="button"
                    className="ml-1 font-medium text-indigo-700 underline underline-offset-4"
                    onClick={() => setFormOpen(true)}
                  >
                    {d.chat.fallback}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Chips */}
          {!typing && !summary && (chips.length > 0 || question?.skippable) && (
            <div className="no-scrollbar flex shrink-0 flex-nowrap gap-2 overflow-x-auto overscroll-x-contain px-4 pb-2 pt-1 md:px-6">
              {chips.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => send(c)}
                  className="min-h-11 shrink-0 whitespace-nowrap rounded-full border border-hairline bg-background/80 px-4 text-[14px] font-medium text-ink hover:border-indigo-700"
                >
                  {c}
                </button>
              ))}
              {question?.skippable && (
                <button
                  type="button"
                  onClick={() => send(d.brief.skip)}
                  className="min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-[14px] font-medium text-muted-foreground underline underline-offset-4"
                >
                  {d.brief.skip}
                </button>
              )}
            </div>
          )}

          {/* Composer */}
          <div className="border-t border-hairline px-3 pb-3 pt-2 md:px-4">
            {plan && (
              <div className="mb-2 flex">
                <span className="inline-flex items-center gap-1 rounded-full bg-mist-100 py-0.5 pl-3 pr-1 text-[13px] font-medium text-indigo-700">
                  {fill(d.chat.plan_chip, { plan: planName(d, plan) })}
                  <button
                    type="button"
                    onClick={() => setPlan(null)}
                    className="inline-flex size-8 items-center justify-center rounded-full"
                    aria-label={d.chat.plan_remove}
                  >
                    <X className="size-3.5" />
                  </button>
                </span>
              </div>
            )}
            {speech.listening && (
              <p className="mb-2 flex items-center gap-2 text-[13px] text-indigo-700" role="status">
                <span className="flex h-4 items-center gap-0.5" aria-hidden="true">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className="level-bar block h-4 w-1 rounded-full bg-indigo-700"
                      style={{ animationDelay: `${i * 0.12}s` }}
                    />
                  ))}
                </span>
                {d.chat.mic_listening}
              </p>
            )}
            <form
              className="flex items-end gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void send(input);
              }}
            >
              <label htmlFor="chat-input" className="sr-only">
                {d.chat.placeholder}
              </label>
              <textarea
                id="chat-input"
                ref={taRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKey}
                onFocus={() => {
                  if (isMobile()) setSheet(true);
                  track("chat_open");
                }}
                placeholder={d.chat.placeholder}
                maxLength={1500}
                className="max-h-40 min-h-11 flex-1 resize-none rounded-[16px] border border-hairline bg-background/90 px-4 py-2.5 text-[16px] text-ink outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-indigo-700"
              />
              {speech.supported && (
                <button
                  type="button"
                  onClick={toggleMic}
                  aria-label={d.chat.mic_label}
                  aria-pressed={speech.listening}
                  className={cn(
                    "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-hairline",
                    speech.listening
                      ? "bg-indigo-700 text-primary-foreground"
                      : "bg-background/80 text-ink",
                  )}
                >
                  <Mic className="size-5" />
                </button>
              )}
              <button
                type="submit"
                aria-label={d.chat.send_label}
                disabled={!input.trim() || typing}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-indigo-700 text-primary-foreground disabled:opacity-40"
              >
                <ArrowUp className="size-5" />
              </button>
            </form>
            <p className="mt-1.5 text-center text-[12px] leading-snug text-muted-foreground">
              {d.chat.disclosure}{" "}
              <button
                type="button"
                onClick={() => setFormOpen(true)}
                className="inline-flex min-h-6 items-center font-medium text-ink underline decoration-violet-500 underline-offset-4"
              >
                {d.chat.fallback}
              </button>
            </p>
          </div>
    </>
  );

  return (
    <section
      ref={sectionRef}
      id="chat"
      className="cloudy cloud-chat relative mx-auto max-w-[1440px] scroll-mt-0 px-4 pb-6 pt-[88px] md:px-6"
    >
      <FlyingBubbles sizes={BUBBLES} />
      <div className="relative mx-auto max-w-[760px]">
        <Glass
          className="glass-thin relative flex h-[min(720px,calc(100svh-112px))] flex-col overflow-hidden"
          aria-hidden={sheet || undefined}
        >
          {!sheet && panel}
        </Glass>
        {sheet &&
          createPortal(
            <div
              className="chat-sheet fixed inset-x-0 z-[200] flex flex-col"
              style={{ top: vv ? `${vv.top}px` : 0, height: vv ? `${vv.height}px` : "100dvh" }}
              role="dialog"
              aria-modal="true"
              aria-label={d.chat.header}
            >
              {panel}
            </div>,
            document.body,
          )}

      </div>
      <BriefFormDialog adapter={adapter} />
    </section>
  );
}
