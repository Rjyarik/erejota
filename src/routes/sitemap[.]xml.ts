import { createFileRoute } from "@tanstack/react-router";
import { LOCALES, paths } from "@/content";

const SITE = "https://erre-jota.com";

// Home, pricing and FAQ in every language, with hreflang alternates, for search engines and AI crawlers.
function sitemap() {
  const pages = ["home", "prices", "faq"] as const;
  const urls = pages.flatMap((p) =>
    LOCALES.map((l) => {
      const alts = LOCALES.map(
        (a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${SITE}${paths[a][p]}"/>`,
      ).join("");
      return `<url><loc>${SITE}${paths[l][p]}</loc>${alts}<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${paths.es[p]}"/><changefreq>weekly</changefreq><priority>${p === "home" ? "1.0" : "0.8"}</priority></url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join("")}</urlset>`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(sitemap(), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
