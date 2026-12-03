import { createFileRoute } from "@tanstack/react-router";
import { listDrive } from "@/lib/drive.server";

export const Route = createFileRoute("/api/public/drive")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const { items } = await listDrive();
          return Response.json({ items }, { headers: { "Cache-Control": "public, max-age=300" } });
        } catch {
          return Response.json({ items: [] }, { status: 503 });
        }
      },
    },
  },
});
