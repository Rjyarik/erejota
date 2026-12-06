import page from "./page.html?raw";

/** Yaroslav Raspopov's personal link-in-bio page (rj.erre-jota.com and erre-jota.com/rj). */
export const RJ_HOST_PREFIX = "rj.";

export function rjResponse(): Response {
  return new Response(page, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
}

/** True when the request targets the rj.* subdomain root. */
export function isRjHostRoot(request: Request): boolean {
  const url = new URL(request.url);
  return url.hostname.startsWith(RJ_HOST_PREFIX) && (url.pathname === "/" || url.pathname === "");
}
