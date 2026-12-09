/** Server-only model access through Groq (OpenAI-compatible API). */
const GROQ_URL = "https://api.groq.com/openai/v1";

export function groqConfig() {
  const key = process.env["GROQ_API_KEY"];
  const model = process.env["GROQ_CHAT_MODEL"] || "qwen/qwen3.8-27b";
  const checkModel = process.env["GROQ_CHECK_MODEL"] || "openai/gpt-oss-120b";
  if (!key) throw new Error("Groq is not configured");
  return { key, model, checkModel };
}

/** Hides reasoning tokens so only the answer reaches the visitor. */
function reasoningOpts(model: string): Record<string, unknown> {
  if (model.startsWith("qwen/")) return { reasoning_format: "hidden" };
  if (model.startsWith("openai/gpt-oss")) return { include_reasoning: false };
  return {};
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Seconds Groq asks us to wait after a 429 (Retry-After header or "try again in 1.2s"), capped. */
async function waitFor(res: Response): Promise<number> {
  const h = Number(res.headers.get("retry-after"));
  if (h > 0) return Math.min(h, 8);
  const m = (await res.clone().text()).match(/try again in ([\d.]+)\s*(ms|s)/i);
  if (m) return Math.min(Number(m[1]) / (m[2] === "ms" ? 1000 : 1), 8);
  return 2;
}

/** One call; on a rate limit (429) waits as Groq asks (up to 8 s) and tries once more. */
async function call(key: string, model: string, body: Record<string, unknown>) {
  const res = await call1(key, model, body);
  if (res.status !== 429) return res;
  await sleep((await waitFor(res)) * 1000 + 250);
  return call1(key, model, body);
}

async function call1(key: string, model: string, body: Record<string, unknown>) {
  const { max_tokens, ...rest } = body;
  return fetch(`${GROQ_URL}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      ...reasoningOpts(model),
      ...rest,
      ...(max_tokens ? { max_completion_tokens: max_tokens } : {}),
    }),
  });
}

/**
 * Chat completion. role "main" = conversation model; role "check" = verification model
 * (field extraction, summary drafts). If the chosen model fails, the other one answers.
 */
export async function openRouterChat(
  body: Record<string, unknown>,
  role: "main" | "check" = "main",
) {
  const { key, model, checkModel } = groqConfig();
  const first = role === "main" ? model : checkModel;
  const second = role === "main" ? checkModel : model;
  let res = await call(key, first, body);
  if (!res.ok) {
    const t = await res.text();
    console.error(`Groq ${first} failed [${res.status}]: ${t.slice(0, 500)}`);
    res = await call(key, second, body);
    if (!res.ok) {
      const t2 = await res.text();
      console.error(`Groq ${second} failed [${res.status}]: ${t2.slice(0, 500)}`);
      throw new Error(`Groq ${res.status}`);
    }
  }
  return res;
}

/** Speech to text with Whisper on Groq. */
export async function groqTranscribe(file: Blob, lang: string) {
  const { key } = groqConfig();
  const fd = new FormData();
  fd.append("file", file, "voice.webm");
  fd.append("model", process.env["GROQ_VOICE_MODEL"] || "whisper-large-v3-turbo");
  fd.append("language", lang);
  fd.append("response_format", "json");
  const res = await fetch(`${GROQ_URL}/audio/transcriptions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}` },
    body: fd,
  });
  if (!res.ok) {
    console.error(`Groq transcription failed [${res.status}]: ${(await res.text()).slice(0, 500)}`);
    throw new Error(`Groq ${res.status}`);
  }
  const j = (await res.json()) as { text?: string };
  return String(j.text ?? "").trim();
}

export async function sha256Hex(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function clientIp(request: Request) {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}
