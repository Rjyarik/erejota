import { createFileRoute } from "@tanstack/react-router";
import { rjResponse } from "@/lib/rj/page.server";

// Yaroslav's personal link-in-bio page; also served at the root of rj.erre-jota.com (see src/server.ts).
export const Route = createFileRoute("/rj")({
  server: { handlers: { GET: () => rjResponse() } },
});
