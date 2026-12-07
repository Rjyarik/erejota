import { createFileRoute } from "@tanstack/react-router";
import { isUnlocked } from "@/lib/offstage/page.server";

// Storage for the /offstage analytics page: monthly POS reports and calculation settings.
// public.offstage_store has RLS with no policies — only this server route (service role) touches it,
// and only after the page password cookie is verified.
const KEY = /^(settings|report:\d{4}-(0[1-9]|1[0-2]))$/;
const MAX_BYTES = 2_000_000;
const TABLE = "offstage_store";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "private, no-store" },
  });

type Result = { data?: unknown; error: unknown };
type Store = {
  select(columns: string): PromiseLike<Result>;
  upsert(row: { key: string; value: unknown; updated_at: string }): PromiseLike<Result>;
  delete(): { eq(column: string, value: string): PromiseLike<Result> };
};

async function db(): Promise<Store> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  // Table is created by migration; cast until generated types include it.
  return (supabaseAdmin as unknown as { from: (t: string) => Store }).from(TABLE);
}

async function readBody(request: Request): Promise<{ key: string; value?: unknown } | null> {
  const text = await request.text().catch(() => "");
  if (!text || text.length > MAX_BYTES) return null;
  try {
    const b = JSON.parse(text) as { key?: unknown; value?: unknown };
    return typeof b.key === "string" && KEY.test(b.key) ? { key: b.key, value: b.value } : null;
  } catch {
    return null;
  }
}

export const Route = createFileRoute("/api/offstage/data")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (!isUnlocked(request.headers.get("cookie"))) return json({ error: "locked" }, 401);
        const { data, error } = await (await db()).select("key, value");
        if (error) return json({ error: "db" }, 500);
        const rows = (data ?? []) as { key: string; value: unknown }[];
        return json({
          reports: rows.filter((r) => r.key.startsWith("report:")).map((r) => r.value),
          settings: rows.find((r) => r.key === "settings")?.value ?? null,
        });
      },
      PUT: async ({ request }) => {
        if (!isUnlocked(request.headers.get("cookie"))) return json({ error: "locked" }, 401);
        const b = await readBody(request);
        if (!b || b.value == null || typeof b.value !== "object")
          return json({ error: "bad request" }, 400);
        const { error } = await (
          await db()
        ).upsert({ key: b.key, value: b.value, updated_at: new Date().toISOString() });
        return error ? json({ error: "db" }, 500) : json({ ok: true });
      },
      DELETE: async ({ request }) => {
        if (!isUnlocked(request.headers.get("cookie"))) return json({ error: "locked" }, 401);
        const b = await readBody(request);
        if (!b || !b.key.startsWith("report:")) return json({ error: "bad request" }, 400);
        const { error } = await (await db()).delete().eq("key", b.key);
        return error ? json({ error: "db" }, 500) : json({ ok: true });
      },
    },
  },
});
