import { createFileRoute } from "@tanstack/react-router";
import { driveHeaders, driveMediaUrl, listDrive } from "@/lib/drive.server";

/** Streams a file from the portfolio folder only (ids outside it get 404); ?thumb=1 returns its cover. */
export const Route = createFileRoute("/api/public/drive-media/$id")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const { items, thumbs } = await listDrive().catch(() => ({
          items: [],
          thumbs: new Map<string, string>(),
        }));
        if (!items.some((i) => i.id === params.id))
          return new Response("Not found", { status: 404 });
        const thumb = new URL(request.url).searchParams.has("thumb");
        let upstream: Response;
        if (thumb) {
          const t = thumbs.get(params.id);
          if (!t) return new Response("Not found", { status: 404 });
          upstream = await fetch(t);
        } else {
          const h: Record<string, string> = driveHeaders();
          const range = request.headers.get("range");
          if (range) h["Range"] = range;
          upstream = await fetch(driveMediaUrl(params.id), { headers: h });
        }
        if (!upstream.ok && upstream.status !== 206) {
          console.error(`Drive media failed [${upstream.status}]`);
          return new Response("Unavailable", { status: 502 });
        }
        const out = new Headers();
        for (const k of ["content-type", "content-length", "content-range", "accept-ranges"]) {
          const v = upstream.headers.get(k);
          if (v) out.set(k, v);
        }
        if (!out.has("accept-ranges") && !thumb) out.set("accept-ranges", "bytes");
        out.set("Cache-Control", "public, max-age=3600");
        return new Response(upstream.body, { status: upstream.status, headers: out });
      },
    },
  },
});
