import { createHmac, createHash, timingSafeEqual } from "node:crypto";
import en from "./en.html?raw";
import es from "./es.html?raw";

export type Lang = "en" | "es";
const DOCS: Record<Lang, string> = { en, es };
export const COOKIE = "heygen_gate";

const sha = (s: string) => createHash("sha256").update(s, "utf8").digest();

export function passwordMatches(input: string): boolean {
  const expected = process.env["HEYGEN_PAGE_PASSWORD"];
  if (!expected) return false;
  return timingSafeEqual(sha(input), sha(expected));
}

export function token(): string {
  return createHmac("sha256", process.env["HEYGEN_PAGE_SESSION_SECRET"] ?? "").update("heygen-unlocked-v1").digest("hex");
}

export function isUnlocked(cookieHeader: string | null): boolean {
  if (!process.env["HEYGEN_PAGE_SESSION_SECRET"]) return false;
  const m = /(?:^|;\s*)heygen_gate=([a-f0-9]{64})/.exec(cookieHeader ?? "");
  return !!m && timingSafeEqual(sha(m[1]!), sha(token()));
}

const THEME_HEAD = `<meta name="robots" content="noindex,nofollow"><script>(function(){try{var t=localStorage.getItem('hg-theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}})()</script><style>
@media screen{html[data-theme=dark]{--ink:#e4eeec;--muted:#9db0b2;--line:#253a3c;--accent:#62d9c6;--paper:#0a1313;color-scheme:dark}
html[data-theme=dark] body{background:var(--paper);color:var(--ink)}
html[data-theme=dark] section{background:#101c1d}
html[data-theme=dark] header,html[data-theme=dark] .dark{background:#0c2626}
html[data-theme=dark] .metric{background:#152a2a}html[data-theme=dark] .metric b{color:#8debd9}
html[data-theme=dark] tr.total{background:#163230}html[data-theme=dark] .bar{background:#1b2f30}
html[data-theme=dark] input{background:#0c1617}html[data-theme=dark] button{background:#00a08f}}
.hg-bar{position:fixed;bottom:12px;right:12px;z-index:10;display:flex;gap:6px;padding:6px;border-radius:999px;background:color-mix(in srgb,var(--paper) 85%,transparent);border:1px solid var(--line);backdrop-filter:blur(10px)}
.hg-bar a,.hg-bar button{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border-radius:999px;font-size:13px;font-weight:bold;text-decoration:none;color:var(--ink);background:transparent;border:0;cursor:pointer}
.hg-bar [aria-current=true]{background:var(--accent);color:#fff}
@media print{.hg-bar{display:none}}</style>`;

function toolbar(lang: Lang) {
  const theme = lang === "es" ? "Cambiar tema" : "Toggle theme";
  return `<div class="hg-bar"><a href="?lang=en" hreflang="en" aria-current="${lang === "en"}">EN</a><a href="?lang=es" hreflang="es" aria-current="${lang === "es"}">ES</a><button type="button" aria-label="${theme}" title="${theme}" onclick="var h=document.documentElement,t=h.dataset.theme==='dark'?'light':'dark';h.dataset.theme=t;try{localStorage.setItem('hg-theme',t)}catch(e){}">◐</button></div>`;
}

export function renderDoc(lang: Lang): string {
  return DOCS[lang].replace("</head>", `${THEME_HEAD}</head>`).replace("<body>", `<body>${toolbar(lang)}`);
}

export function renderGate(lang: Lang, error: boolean): string {
  const t = lang === "es"
    ? { title: "Página protegida", label: "Contraseña", btn: "Entrar", err: "Contraseña incorrecta" }
    : { title: "Protected page", label: "Password", btn: "Enter", err: "Incorrect password" };
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${t.title}</title>${THEME_HEAD}<style>:root{--ink:#17232a;--muted:#637078;--line:#dce4e4;--accent:#007e71;--paper:#f5f7f5}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--paper);color:var(--ink);font:16px/1.5 Arial,Helvetica,sans-serif}form{width:min(360px,90vw);display:grid;gap:12px}h1{margin:0 0 8px;font-size:28px;letter-spacing:-.03em}label{font-size:13px;color:var(--muted)}input{padding:12px;border:1px solid var(--line);border-radius:8px;font:inherit;color:var(--ink);background:transparent}button{border:0;background:var(--accent);color:#fff;padding:12px;border-radius:8px;font:inherit;font-weight:bold;cursor:pointer}p{color:#c0392b;margin:0}</style></head><body>${toolbar(lang)}<form method="post" action="?lang=${lang}"><h1>${t.title}</h1><label for="pw">${t.label}</label><input id="pw" name="password" type="password" autocomplete="current-password" required autofocus>${error ? `<p role="alert">${t.err}</p>` : ""}<button type="submit">${t.btn}</button></form></body></html>`;
}
