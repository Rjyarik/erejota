import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { fill, getDict, type Locale } from "@/content";
import {
  BRIEF_KEYS,
  emptyBrief,
  type BriefFields,
  type BriefKey,
  type ChatMessage,
} from "@/lib/chat/adapter";
import { captureUtm, RealChatAdapter } from "@/lib/chat/real";
import { validateBrief } from "../chat/BriefForm";
import { useSpeech } from "../chat/useSpeech";

type Msg = { id: number; role: "user" | "assistant"; text: string };

const OPTIONAL: BriefKey[] = ["website"];
const gold = "linear-gradient(160deg, #b07a43, #5e3a1b)";
const field: CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid #0000002e",
  background: "#00000008",
  color: "#16181d",
  font: "15px 'Inter Tight', system-ui, sans-serif",
};

/** The real RJ chat (same server flow as the rest of the site), styled for the studio panel. */
export function StudioChat({ P, compact }: { P: { locale: Locale }; compact?: string }) {
  const d = getDict(P.locale);
  const [adapter] = useState(() => new RealChatAdapter());
  const nextId = useRef(1);
  const [messages, setMessages] = useState<Msg[]>(() => [
    { id: 0, role: "assistant", text: d.chat.greeting },
  ]);
  const [chips, setChips] = useState<string[]>(d.chat.chips);
  const [fields, setFields] = useState<BriefFields>(emptyBrief);
  const [summary, setSummary] = useState(false);
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "ok">("idle");
  const listRef = useRef<HTMLDivElement>(null);
  const streamId = useRef<number | null>(null);
  const sentAt = useRef<number[]>([]);

  useEffect(() => captureUtm(), []);
  // Voice input: recorded in the browser, transcribed on the server (Whisper on Groq).
  const speech = useSpeech(P.locale, (t) => setInput((v) => (v ? `${v} ${t}` : t)));
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, summary, error, state]);

  const history = useMemo<ChatMessage[]>(
    () => messages.map((m) => ({ role: m.role, text: m.text })),
    [messages],
  );

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    const now = Date.now();
    sentAt.current = sentAt.current.filter((t) => now - t < 60_000);
    if (sentAt.current.length >= 10) return setError(d.chat.error_limit);
    sentAt.current.push(now);
    if (speech.listening) speech.stop();
    setError(null);
    setChips([]);
    setInput("");
    setMessages((m) => [...m, { id: nextId.current++, role: "user", text }]);
    setTyping(true);
    try {
      for await (const ev of adapter.sendMessage(
        [...history, { role: "user", text }],
        P.locale,
        null,
      )) {
        if (ev.type === "text_delta") {
          const sid = streamId.current;
          if (sid === null) {
            const id = nextId.current++;
            streamId.current = id;
            setTyping(false);
            setMessages((m) => [...m, { id, role: "assistant", text: ev.text }]);
          } else
            setMessages((m) => m.map((x) => (x.id === sid ? { ...x, text: x.text + ev.text } : x)));
          continue;
        }
        const ended = streamId.current;
        streamId.current = null;
        if (ended !== null)
          // Drop a streamed message that only repeats the assistant message right before it.
          setMessages((m) => {
            const i = m.findIndex((x) => x.id === ended);
            const prev = i > 0 ? m[i - 1] : undefined;
            const cur = m[i];
            return cur && prev?.role === "assistant" && prev.text.trim() === cur.text.trim()
              ? m.filter((x) => x.id !== ended)
              : m;
          });
        if (ev.type === "text_end") continue;
        if (ev.type === "text")
          setMessages((m) =>
            m[m.length - 1]?.role === "assistant" && m[m.length - 1]?.text.trim() === ev.text.trim()
              ? m
              : [...m, { id: nextId.current++, role: "assistant", text: ev.text }],
          );
        else if (ev.type === "field") setFields((f) => ({ ...f, [ev.key]: ev.value }));
        else if (ev.type === "flag" && ev.flag === "question") setChips(ev.chips ?? []);
        else if (ev.type === "flag" && ev.flag === "summary") setSummary(true);
        else if (ev.type === "error")
          setError(ev.code === "rate_limit" ? d.chat.error_limit : d.chat.error_ai);
      }
    } catch {
      setError(d.chat.error_ai);
    } finally {
      streamId.current = null;
      setTyping(false);
    }
  };

  const errs = validateBrief(fields, d.form);
  const submit = async () => {
    if (Object.keys(errs).length || !consent) return;
    setState("sending");
    try {
      const r = await adapter.submitBrief(fields, history, consent, {
        lang: P.locale,
        plan: null,
        source: "chat",
      });
      if (!r.ok) throw new Error("fail");
      setState("ok");
    } catch {
      setState("idle");
      setError(d.chat.error_send);
    }
  };

  const small = compact === "1";
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        padding: small ? "10px 14px 14px" : "12px 16px 16px",
      }}
    >
      <div
        ref={listRef}
        aria-live="polite"
        style={{
          maxHeight: small ? 190 : "min(300px, 36vh)",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          paddingRight: 2,
        }}
      >
        {messages.map((m) => (
          <p
            key={m.id}
            style={{
              margin: 0,
              maxWidth: "88%",
              alignSelf: m.role === "user" ? "flex-end" : "flex-start",
              padding: "10px 13px",
              borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
              background: m.role === "user" ? gold : "#00000010",
              color: m.role === "user" ? "#fbf3e4" : "#16181d",
              fontSize: 15,
              lineHeight: 1.45,
              whiteSpace: "pre-wrap",
            }}
          >
            {m.text}
          </p>
        ))}
        {typing && <p style={{ margin: 0, fontSize: 13, color: "#5d6068" }}>{d.chat.typing}</p>}
        {summary && state !== "ok" && (
          <div
            style={{
              display: "grid",
              gap: 8,
              padding: 12,
              borderRadius: 14,
              border: "1px solid #8a5a2b",
              background: "#00000006",
            }}
          >
            <b style={{ fontSize: 15 }}>{d.chat.summary_title}</b>
            {BRIEF_KEYS.map((k, i) => (
              <label key={k} style={{ display: "grid", gap: 4, fontSize: 12.5, color: "#5d6068" }}>
                <span>
                  {d.brief.labels[i]}
                  {OPTIONAL.includes(k) ? ` (${d.form.optional})` : ""}
                </span>
                {k === "project_summary" ? (
                  <textarea
                    rows={3}
                    value={fields[k]}
                    onChange={(e) => setFields({ ...fields, [k]: e.target.value })}
                    style={field}
                  />
                ) : (
                  <input
                    type={k === "email" ? "email" : "text"}
                    value={fields[k]}
                    onChange={(e) => setFields({ ...fields, [k]: e.target.value })}
                    style={field}
                  />
                )}
                {errs[k] && <span style={{ color: "#c2410c" }}>{errs[k]}</span>}
              </label>
            ))}
            <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13.5 }}>
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              {d.chat.consent}
            </label>
            <button
              type="button"
              onClick={submit}
              disabled={!consent || Object.keys(errs).length > 0 || state === "sending"}
              style={{
                minHeight: 44,
                borderRadius: 3,
                border: 0,
                background: gold,
                color: "#fbf3e4",
                font: "700 14px 'Inter Tight', sans-serif",
                opacity: !consent || Object.keys(errs).length ? 0.55 : 1,
              }}
            >
              {d.chat.submit}
            </button>
          </div>
        )}
        {state === "ok" && (
          <p style={{ margin: 0, fontSize: 15 }}>{fill(d.chat.success, { email: fields.email })}</p>
        )}
        {error && <p style={{ margin: 0, fontSize: 13.5, color: "#c2410c" }}>{error}</p>}
      </div>
      {chips.length > 0 && (
        <div style={{ display: "flex", gap: 6, overflowX: "auto", scrollbarWidth: "none" }}>
          {chips.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => send(c)}
              style={{
                flex: "0 0 auto",
                padding: "8px 11px",
                borderRadius: 3,
                border: "1px solid #00000030",
                background: "#00000008",
                color: "#16181d",
                font: "600 13px 'Inter Tight', sans-serif",
              }}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send(input);
        }}
        style={{ display: "flex", gap: 8 }}
      >
        <label style={{ flex: 1, minWidth: 0 }}>
          <span style={{ position: "absolute", left: -9999 }}>{d.chat.placeholder}</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={d.chat.placeholder}
            style={{ ...field, padding: "13px 14px", borderRadius: 14, fontSize: 16 }}
          />
        </label>
        {speech.supported ? (
          <button
            type="button"
            onClick={() => (speech.listening ? speech.stop() : void speech.start())}
            aria-label={speech.listening ? d.chat.mic_listening : d.chat.mic_label}
            aria-pressed={speech.listening}
            style={{
              width: 48,
              height: 48,
              flex: "0 0 auto",
              borderRadius: "50%",
              border: speech.listening ? 0 : "1px solid #0000002e",
              background: speech.listening ? "#c2410c" : "#ffffff",
              color: speech.listening ? "#fff" : "#16181d",
              display: "grid",
              placeItems: "center",
              animation: speech.listening ? "ping 1.6s infinite" : undefined,
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <rect
                x="9"
                y="3"
                width="6"
                height="11"
                rx="3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M5 11a7 7 0 0 0 14 0M12 18v3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        ) : null}
        <button
          type="submit"
          aria-label={d.chat.send_label}
          disabled={typing}
          style={{
            width: 48,
            height: 48,
            flex: "0 0 auto",
            borderRadius: "50%",
            border: 0,
            background: gold,
            color: "#fbf3e4",
            fontSize: 18,
          }}
        >
          ↑
        </button>
      </form>
      <p style={{ margin: 0, fontSize: 11.5, color: "#5d6068", lineHeight: 1.4 }}>
        {d.chat.disclosure}
      </p>
    </div>
  );
}
