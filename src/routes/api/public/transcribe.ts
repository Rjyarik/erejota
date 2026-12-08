import { createFileRoute } from "@tanstack/react-router";
import { isLocale } from "@/content/locales";
import { clientIp, groqTranscribe, sha256Hex } from "@/lib/chat/server/openrouter";

export const Route = createFileRoute("/api/public/transcribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const q = new URL(request.url).searchParams.get("lang");
        const lang = isLocale(q) ? q : "es";
        const len = Number(request.headers.get("content-length") ?? 0);
        if (len > 8_000_000) return new Response("Too large", { status: 413 });
        const blob = await request.blob();
        if (!blob.size || blob.size > 8_000_000)
          return new Response("Bad request", { status: 400 });
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const ipHash = await sha256Hex(
          `${process.env["RATE_LIMIT_SALT"] ?? ""}:${clientIp(request)}`,
        );
        const { data: allowed } = await supabaseAdmin.rpc("chat_rate_hit", { _ip_hash: ipHash });
        if (allowed === false) return new Response("Rate limited", { status: 429 });
        try {
          const text = await groqTranscribe(blob, lang);
          return Response.json({ text });
        } catch {
          return new Response("Unavailable", { status: 502 });
        }
      },
    },
  },
});
