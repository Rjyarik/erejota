import { createFileRoute } from "@tanstack/react-router";
import {
  COOKIE,
  isUnlocked,
  passwordMatches,
  renderDoc,
  renderGate,
  token,
  type Lang,
} from "@/lib/heygen/page.server";

const langOf = (req: Request): Lang =>
  new URL(req.url).searchParams.get("lang") === "en" ? "en" : "es";
const html = (body: string, status = 200, extra: Record<string, string> = {}) =>
  new Response(body, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
      ...extra,
    },
  });

export const Route = createFileRoute("/heygen")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const lang = langOf(request);
        return isUnlocked(request.headers.get("cookie"))
          ? html(renderDoc(lang))
          : html(renderGate(lang, false), 401);
      },
      POST: async ({ request }) => {
        const lang = langOf(request);
        const form = await request.formData().catch(() => null);
        const pw = form?.get("password");
        if (typeof pw !== "string" || !passwordMatches(pw))
          return html(renderGate(lang, true), 401);
        return new Response(null, {
          status: 303,
          headers: {
            Location: `/heygen?lang=${lang}`,
            "Set-Cookie": `${COOKIE}=${token()}; Path=/heygen; Max-Age=2592000; HttpOnly; Secure; SameSite=None`,
          },
        });
      },
    },
  },
});
