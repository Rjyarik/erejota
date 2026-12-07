import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import page from "./page.html?raw";

/**
 * Private bar analytics for OffStage at /offstage.
 * Gated by the server-checked password OFFSTAGE_PAGE_PASSWORD and an HMAC cookie
 * (OFFSTAGE_PAGE_SESSION_SECRET); the page ships no sales data — reports live in
 * public.offstage_store and are read through /api/offstage/data only after unlock.
 */
export const COOKIE = "offstage_gate";

const sha = (s: string) => createHash("sha256").update(s, "utf8").digest();

export function passwordMatches(input: string): boolean {
  const expected = process.env["OFFSTAGE_PAGE_PASSWORD"];
  if (!expected) return false;
  return timingSafeEqual(sha(input), sha(expected));
}

export function token(): string {
  return createHmac("sha256", process.env["OFFSTAGE_PAGE_SESSION_SECRET"] ?? "")
    .update("offstage-unlocked-v1")
    .digest("hex");
}

export function isUnlocked(cookieHeader: string | null): boolean {
  if (!process.env["OFFSTAGE_PAGE_SESSION_SECRET"]) return false;
  const m = /(?:^|;\s*)offstage_gate=([a-f0-9]{64})/.exec(cookieHeader ?? "");
  return !!m && timingSafeEqual(sha(m[1]!), sha(token()));
}

export const html = (body: string, status = 200, extra: Record<string, string> = {}) =>
  new Response(body, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
      ...extra,
    },
  });

export const renderDoc = () => page;

export function renderGate(error: boolean): string {
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#e4002b"><title>OffStage · вход</title><style>:root{color-scheme:light dark;--bg:light-dark(#fff,#0e0e0e);--ink:light-dark(#111,#f1f1f1);--mute:light-dark(#666,#9c9c9c);--line:light-dark(#ddd,#333)}*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,sans-serif;border-top:6px solid #e4002b}form{width:min(360px,90vw);display:grid;gap:12px}h1{margin:0 0 4px;font-size:30px;line-height:1.1}label{font-size:13px;color:var(--mute)}input{min-height:48px;padding:12px;border:1px solid var(--line);border-radius:8px;font:inherit;font-size:16px;color:var(--ink);background:transparent}button{min-height:48px;border:0;background:#e4002b;color:#fff;border-radius:8px;font:inherit;font-weight:700;cursor:pointer}p{color:#e4002b;margin:0}</style></head><body><form method="post"><h1>OffStage · бар</h1><label for="pw">Пароль</label><input id="pw" name="password" type="password" autocomplete="current-password" required autofocus>${error ? `<p role="alert">Неверный пароль</p>` : ""}<button type="submit">Войти</button></form></body></html>`;
}
