import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { isRjHostRoot, rjResponse } from "./lib/rj/page.server";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

/** Old inner pages, now sections of the one-page home in each language: permanent redirects keep their links and search ranking. */
const MOVED: Record<string, string> = {
  "/es/formatos": "/es",
  "/es/como-trabajamos": "/es",
  "/es/preguntas-frecuentes": "/es",
  "/es/contacto": "/es",
  "/en/formats": "/en",
  "/en/how-we-work": "/en",
  "/en/faq": "/en",
  "/en/contact": "/en",
  "/de/formate": "/de",
  "/de/so-arbeiten-wir": "/de",
  "/de/faq": "/de",
  "/de/kontakt": "/de",
  "/fr/formats": "/fr",
  "/fr/comment-nous-travaillons": "/fr",
  "/fr/questions-frequentes": "/fr",
  "/fr/contact": "/fr",
  "/it/formati": "/it",
  "/it/come-lavoriamo": "/it",
  "/it/domande-frequenti": "/it",
  "/it/contatti": "/it",
  "/ru/formaty": "/ru",
  "/ru/kak-my-rabotaem": "/ru",
  "/ru/voprosy": "/ru",
  "/ru/kontakty": "/ru",
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    // rj.erre-jota.com serves the personal link-in-bio page at its root.
    if (isRjHostRoot(request)) return rjResponse();
    const moved = MOVED[new URL(request.url).pathname.replace(/\/$/, "")];
    if (moved) return new Response(null, { status: 301, headers: { Location: moved } });
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
