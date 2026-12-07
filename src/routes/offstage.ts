import { createFileRoute } from "@tanstack/react-router";
import {
  COOKIE,
  html,
  isUnlocked,
  passwordMatches,
  renderDoc,
  renderGate,
  token,
} from "@/lib/offstage/page.server";

// Private OffStage bar analytics (password-gated, data via /api/offstage/data).
export const Route = createFileRoute("/offstage")({
  server: {
    handlers: {
      GET: ({ request }) =>
        isUnlocked(request.headers.get("cookie"))
          ? html(renderDoc())
          : html(renderGate(false), 401),
      POST: async ({ request }) => {
        const form = await request.formData().catch(() => null);
        const pw = form?.get("password");
        if (typeof pw !== "string" || !passwordMatches(pw)) return html(renderGate(true), 401);
        return new Response(null, {
          status: 303,
          headers: {
            Location: "/offstage",
            "Set-Cookie": `${COOKIE}=${token()}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`,
          },
        });
      },
    },
  },
});
