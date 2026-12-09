import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { LANG_NAMES, LOCALES } from "@/content/locales";
import { getDict } from "@/content";
import { LIMITS, normalizePlanInterest } from "@/lib/chat/rules";
import { openRouterChat } from "@/lib/chat/server/openrouter";

const str = (max: number) => z.string().trim().max(max);
const Body = z.object({
  fields: z.object({
    brand: str(200).min(1),
    name: str(200).min(1),
    email: str(254).email(),
    website: str(500).optional().default(""),
    first_product: str(300).min(1),
    plan_interest: str(200).min(1),
    project_summary: str(4000).min(1),
  }),
  consent: z.literal(true),
  lang: z.enum(LOCALES),
  source: z.enum(["chat", "form"]),
  plan: z.enum(["start_300", "monthly_1000", "monthly_3000", "monthly_5000"]).nullable(),
  age_restricted: z.boolean().default(false),
  transcript: z
    .array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().max(6000) }))
    .max(80)
    .default([]),
  utm: z.record(z.string().max(40), z.string().max(200)).nullable().optional(),
  hp: z.string().max(0).optional().default(""),
});
type Lead = z.infer<typeof Body>;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function draftProposal(b: Lead) {
  const f = b.fields;
  const lang = LANG_NAMES[b.lang];
  const res = await openRouterChat({
    max_tokens: 500,
    temperature: 0.4,
    messages: [
      {
        role: "system",
        content: `You write internal proposal drafts for ERRE JOTA, a creative production studio in Valencia. Write in ${lang}, plain text, under 250 words, no markdown headings, no emojis. Structure:
1) What they asked for, in their own words.
2) Suggested first piece and what it would include, marked "to be confirmed" (in the draft language).
3) Which monthly plan could fit later and why.
4) Next step: a call with the ERRE JOTA team.
Prices: the first piece is 300 € paid upfront, credited to the first month of the contract. Monthly plans: 1.000 € Social content, 3.000 € Full creative studio, the top package (English: €1,000 / €3,000). Real estate: Pilot 150 €, Essential 350 €/mo, Professional 690 €/mo, Luxury Signature 1.290 €/mo, 360° virtual tour from 300 €. Never invent results, clients, guarantees or delivery dates.`,
      },
      {
        role: "user",
        content: JSON.stringify({
          brand: f.brand,
          website: f.website,
          first_product: f.first_product,
          plan_interest: f.plan_interest,
          preselected_plan: b.plan,
          summary: f.project_summary,
          age_restricted: b.age_restricted,
        }),
      },
    ],
  });
  const j: any = await res.json();
  return String(j.choices?.[0]?.message?.content ?? "").trim();
}

async function sendEmail(key: string, payload: Record<string, unknown>) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${(await r.text()).slice(0, 300)}`);
}

export const Route = createFileRoute("/api/public/submit-lead")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const raw = await request.text();
        if (new TextEncoder().encode(raw).length > LIMITS.maxLeadBodyBytes)
          return Response.json({ ok: false, error: "too_large" }, { status: 413 });
        let b: Lead;
        try {
          const json = JSON.parse(raw);
          // Honeypot: bots filling the hidden field get a silent success and nothing is stored.
          if (typeof json?.hp === "string" && json.hp.length > 0)
            return Response.json({ ok: true });
          b = Body.parse(json);
        } catch {
          return Response.json({ ok: false, error: "invalid" }, { status: 400 });
        }
        const f = b.fields;
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        // 1. Store the lead first so it is never lost.
        const { data: row, error } = await supabaseAdmin
          .from("leads")
          .insert({
            brand: f.brand,
            name: f.name,
            email: f.email,
            website: f.website || null,
            first_product: f.first_product,
            plan_interest: normalizePlanInterest(f.plan_interest),
            preselected_plan: b.plan,
            brief: f.project_summary,
            language: b.lang,
            age_restricted: b.age_restricted,
            source: b.source,
            transcript: b.source === "chat" ? b.transcript : null,
            consent_at: new Date().toISOString(),
            utm: b.utm && Object.keys(b.utm).length ? b.utm : null,
          })
          .select("id")
          .single();
        if (error || !row) {
          console.error("lead insert failed", error?.message);
          return Response.json({ ok: false, error: "store" }, { status: 500 });
        }

        // 2. Proposal draft (best effort).
        let draft = "";
        try {
          draft = await draftProposal(b);
          if (draft)
            await supabaseAdmin.from("leads").update({ proposal_draft: draft }).eq("id", row.id);
        } catch (e) {
          console.error("proposal draft failed", e instanceof Error ? e.message : e);
        }

        // 3. Emails (best effort; skipped while secrets are missing).
        const key = process.env["RESEND_API_KEY"];
        const from = process.env["LEAD_FROM"];
        const team = process.env["LEAD_NOTIFY_TO"];
        if (!key || !from || !team) {
          console.warn(
            `lead ${row.id}: emails skipped, missing ${[!key && "RESEND_API_KEY", !from && "LEAD_FROM", !team && "LEAD_NOTIFY_TO"].filter(Boolean).join(", ")}`,
          );
          return Response.json({ ok: true });
        }
        const lines: [string, string][] = [
          ["Marca", f.brand],
          ["Nombre", f.name],
          ["Email", f.email],
          ["Web", f.website || "-"],
          ["Primera pieza", f.first_product],
          ["Interés", `${f.plan_interest} (${normalizePlanInterest(f.plan_interest)})`],
          ["Plan preseleccionado", b.plan ?? "-"],
          ["Resumen", f.project_summary],
          ["18+", b.age_restricted ? "SÍ" : "no"],
          ["Idioma", b.lang],
          ["Origen", b.source],
          ["UTM", b.utm ? JSON.stringify(b.utm) : "-"],
        ];
        const transcript = b.transcript
          .map((m) => `<p><b>${m.role === "user" ? "Cliente" : "IA"}:</b> ${esc(m.text)}</p>`)
          .join("");
        try {
          await sendEmail(key, {
            from,
            to: [team],
            reply_to: f.email,
            subject: `Nuevo brief de ${f.brand}: ${f.first_product}`,
            html: `<table>${lines.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>
<h3>Transcripción</h3>${transcript || "<p>(formulario, sin chat)</p>"}
<h3>BORRADOR, revisar antes de enviar</h3><pre style="white-space:pre-wrap;font-family:inherit">${esc(draft || "(no se pudo generar)")}</pre>`,
          });
          await supabaseAdmin
            .from("leads")
            .update({ notified_at: new Date().toISOString() })
            .eq("id", row.id);
        } catch (e) {
          console.error("team email failed", e instanceof Error ? e.message : e);
        }
        try {
          const m = getDict(b.lang).email;
          await sendEmail(key, {
            from,
            to: [f.email],
            reply_to: team,
            subject: `${m.subject}, ${f.name}`,
            html: `<p>${m.hi} ${esc(f.name)},</p>
<p>${m.told}</p>
<p><b>${esc(f.brand)}</b> · ${esc(f.first_product)}<br>${esc(f.project_summary)}</p>
<p>${m.next}</p>
<p>ERRE JOTA</p>`,
          });
        } catch (e) {
          console.error("client email failed", e instanceof Error ? e.message : e);
        }
        return Response.json({ ok: true });
      },
    },
  },
});
