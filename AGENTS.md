<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture rules
- All visible copy lives in `src/content/{es,en,de,fr,it,ru}.ts` (same keys, non-es typed as `Dict`; locale list in `src/content/locales.ts`); components read it via `useSite().d` — `src/test/i18n.test.ts` keeps all six in sync.
- Locale routes are explicit files (`{locale}.*.tsx` for all six locales); `src/content/index.ts` `paths` maps equivalent pages for the language switcher and hreflang — legal slugs differ per language.
- Home (`/{locale}`), pricing (`paths[locale].prices`) and FAQ (`paths[locale].faq`) are the studio pages: a plain white page per language with a client-type switcher (developers, real estate, hotels and restaurants), a header language menu and the real chat in a panel (`src/components/studio/`). The FAQ page is hand-written React (`StudioFaq.tsx`) reading `faq` from the locale content, with FAQPage JSON-LD. The old formats/how/contact pages are removed; `MOVED` in `src/server.ts` 301-redirects them to home so links and rankings carry over. Legal pages still use `InnerPageView`.
- The studio does not offer SEO/GEO or drone-free flight videos any more; keep them out of copy, meta and llms.txt.
- The apartment 3D demo is a Preston Gris page in a full-screen iframe overlay (`P.demo` in `StudioPage.tsx`). The hotel 360° tour and 3D plan render on our own page (`StudioHotel360.tsx`, WebGL panorama viewer) from Preston Gris files used with their permission, stored in `public/studio/media/hotel360/` (`02,40,16,19,10,08.webp`, `maqueta.jpg`); they are committed on the Lovable side, downloaded from estudio3d.prestongris.com/hoteles/.
- Hotels offer: promo, staff training, check-in tutorial, 360° tour and 3D building plan. No podcast, print/menus, interviews or "100 pieces for social" anywhere in copy, prices or meta.
- Studio pages are generated: edit `design/studio/*.dc.html` (the design source), then run `python3 scripts/dc2tsx.py`; it writes `src/components/studio/gen/*` (never edit by hand) and `design/studio/strings.json`. Copy is Spanish in the design; translations live in `design/studio/i18n.<lang>.json` keyed by the Spanish text (missing keys stay Spanish), copied to `src/components/studio/i18n/`. Site-only swaps (real chat, real Preston Gris 3D demo iframe, locale links, language switcher) happen in `site_patch` in the compiler. Media for these pages lives in `public/studio/media/` (mapped from design asset ids in `design/studio/blobs.json`).
- Studio SEO: `studioHead` (`src/components/studio/head.ts`) sets title, description, canonical and hreflang on erre-jota.com plus Organization JSON-LD; `sitemap.xml` and `public/llms.txt` list home, pricing and FAQ in all six languages. The desktop layout renders on the server (crawlable text); phones switch to the phone layout after hydration.
- Client work shown on the site never names the client: cut logos and brand cards out of videos and brand lines out of print before adding them.
- The mobile full-screen chat renders through a portal into `document.body` so no section stacking context can draw over it.
- Chat UI talks only to the `ChatAdapter` interface (`src/lib/chat/adapter.ts`); `RealChatAdapter` (`src/lib/chat/real.ts`) is wired in `HomePage`, `MockChatAdapter` is for tests only.
- Model calls and lead storage live in server routes `src/routes/api/public/chat.ts` and `submit-lead.ts` (Groq with GROQ_API_KEY: main model for the conversation, check model for extraction/summaries and as fallback, Whisper for voice via `api/public/transcribe.ts`); limits and pure rules in `src/lib/chat/rules.ts` — keeps keys server-side and rules testable.
- The brief flow is server-owned (`src/lib/chat/flow.ts`): the server saves clear answers, asks the next field with fixed copy, emits the summary, dedupes text and drops unasked amounts — the model only explains, extracts and answers side questions, so the brief never depends on model obedience.
- `leads` and `rate_limits` have RLS with no policies; only server code with the service role touches them — no public read or write.
- Analytics go through `src/lib/track.ts` (no-op until consent exists).
- Design tokens and the `glass`, `sphere`, `btn-primary`, `btn-secondary` utilities live in `src/styles.css`; components never use raw colours.
- The intro is gated by an inline head script that adds `html.intro-pending` before paint, so returning visitors never see a flash.
- Showreel source selection uses a single video src chosen after hydration when files differ; this prevents downloading the wrong viewport's file, and the same selection controls lightbox framing.
- The internal admin lives only in `src/routes/admin.*.tsx`, `src/components/admin/` and `src/lib/admin/` (client-only, `ssr: false`, noindex) and reads `public.crm_*` tables directly; RLS `is_crm_user()` and `isAllowedEmail` both enforce the team email allow-list, so the public site never shares admin code.

- Property portfolio examples live in PropertyExamples with browser-only lazy panorama loading; this keeps WebGL and videos off the initial page load.
- The Altezza presentation is an attributed static export in public/widgets/altezza with CDN media; its separately domain-licensed 3D model remains on the author’s protected host, and no password or session is shipped.
- Chat assistant persona "RJ" is a sales assistant: strategy (direct path to brief when needs are clear, ≤2 clarifying questions otherwise) lives in the system prompt in `src/lib/chat/server/prompt.ts` — one source sent with every model request.
- Chat quick-reply chips stay on one horizontally scrolling row (`no-scrollbar` utility) — wrapping chips covered messages on phones.
- Instagram embeds live in `InstagramFeed` (profiles erejotta.tech and rjyarik), shown on portfolio and contact pages; copy key `instagram` in every locale.
- Google Drive portfolio feed: `src/lib/drive.server.ts` lists the fixed folder and its subfolders recursively (bounded, 10-min cache) and `api/public/drive-media.$id` proxies only ids in that folder — keeps the Drive key server-side and blocks arbitrary file access. Drive files render as extra cards (`DriveTiles`) at the end of the single horizontal portfolio scroller in `Formats`.
- Portfolio cards show what each piece was made for (`purpose` in works.ts, copy `formats.purposes`) instead of a generic concept tag; all site videos go through `SoundVideo` (starts muted, sound toggle off by default only when the file has audio).
- Typography: Playfair Display (`--font-display`, `headline`/`font-display` utilities, base h1–h3) for the "Ere Jota" wordmark and all headings; General Sans for UI/body; Boska italic only for format words — matches the brand wordmark.
- Heavy Drive videos play from web-optimised CDN copies mapped in `src/content/drive-web.ts` (by Drive id); raw 4K originals stalled and showed a blurry poster.
- Private HeyGen proposal lives at `/heygen` (`src/routes/heygen.ts` serving raw HTML from `src/lib/heygen/{en,es}.html`), gated by server-checked password `HEYGEN_PAGE_PASSWORD` and an HMAC cookie — content never ships to the public site bundle.
- Personal link-in-bio page of Yaroslav lives at `/rj` (`src/routes/rj.ts` serving raw HTML from `src/lib/rj/page.html`); `src/server.ts` serves it at the root of the `rj.*` subdomain (rj.erre-jota.com) — keeps it a single self-contained file outside the site bundle.
- Private OffStage bar analytics lives at `/offstage` (`src/routes/offstage.ts` serving raw HTML from `src/lib/offstage/page.html`), gated by server-checked password `OFFSTAGE_PAGE_PASSWORD` and an HMAC cookie (`OFFSTAGE_PAGE_SESSION_SECRET`); the page ships no sales data — monthly POS reports and settings are stored in `public.offstage_store` (RLS, no policies) and served only by `src/routes/api/offstage/data.ts` after the cookie check, because this repo is public.
