import { getDict, paths, type Locale } from "@/content";
import { studioT } from "./i18n";
import { StudioLangs } from "./StudioLangs";

// The old FAQ item about what a company website needs talks about search and AI-assistant
// visibility, which the studio no longer sells; it is left out in every language.
const SKIP = new Set([21]);

const MORE: Record<Locale, { h: string; p: string }> = {
  es: { h: "¿No encuentras tu pregunta?", p: "Escríbenos y te responde Yaroslav en persona." },
  en: { h: "Can't find your question?", p: "Write to us and Yaroslav will answer you in person." },
  de: {
    h: "Ihre Frage ist nicht dabei?",
    p: "Schreiben Sie uns, Yaroslav antwortet Ihnen persönlich.",
  },
  fr: {
    h: "Vous ne trouvez pas votre question ?",
    p: "Écrivez-nous, Yaroslav vous répond en personne.",
  },
  it: { h: "Non trovi la tua domanda?", p: "Scrivici e ti risponde Yaroslav di persona." },
  ru: { h: "Не нашли свой вопрос?", p: "Напишите нам, и Ярослав ответит вам лично." },
};

const CSS = `
html:has(.ej-faq),body:has(.ej-faq){margin:0;background:#ffffff;color:#16181d}
.ej-faq{min-height:100vh;background:#fff;color:#16181d;font-family:'Inter Tight',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.ej-faq *{box-sizing:border-box}
.ej-faq h1,.ej-faq h2{font-family:'Inter Tight',system-ui,sans-serif}
.ej-faq summary::-webkit-details-marker{display:none}
.ej-faq .hd{position:sticky;top:14px;z-index:20;margin:14px auto 0;width:min(1240px,calc(100% - 28px));display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:10px 10px 10px 24px;border:1px solid #8a5a2b;border-radius:3px;background:#ffffffee;backdrop-filter:blur(18px)}
.ej-faq .wm{font:500 27px 'Playfair Display',Georgia,serif;letter-spacing:-.035em;color:#16181d;text-decoration:none}
.ej-faq .acts{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.ej-faq .b{display:inline-block;padding:11px 16px;border-radius:3px;border:1px solid #00000026;color:#16181d;text-decoration:none;font:600 14px 'Inter Tight',sans-serif;background:#fff;transition:transform .3s}
.ej-faq .b:hover{transform:scale(1.04)}
.ej-faq .b.cu{border:0;background:linear-gradient(160deg,#b07a43,#8a5a2b 50%,#5e3a1b);color:#fbf3e4;font-weight:700}
.ej-faq main{max-width:900px;margin:0 auto;padding:80px 28px 40px}
.ej-faq h1{margin:0 0 36px;font-size:clamp(48px,7vw,96px);line-height:.92;letter-spacing:-.055em;font-weight:900}
.ej-faq details{border-top:1px solid #0000001a}
.ej-faq details:last-of-type{border-bottom:1px solid #0000001a}
.ej-faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px 2px;font-size:19px;font-weight:700;letter-spacing:-.02em;line-height:1.3}
.ej-faq summary i{flex:none;position:relative;width:30px;height:30px;border-radius:50%;border:1px solid #00000026;transition:transform .3s,background .3s}
.ej-faq summary i::before,.ej-faq summary i::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:1.6px;margin:-.8px 0 0 -6px;background:currentColor}
.ej-faq summary i::after{transform:rotate(90deg)}
.ej-faq details[open] summary i{transform:rotate(45deg);background:#f3e7d6;border-color:#b07a43}
.ej-faq .a{margin:0;padding:0 50px 24px 2px;font-size:16.5px;line-height:1.6;color:#3d4048}
.ej-faq .a a{color:#8a5a2b;font-weight:600}
.ej-faq .more{margin:70px 0 0;padding:34px 30px;border-radius:4px;background:#f5f4f0;border:1px solid #0000001a;text-align:center}
.ej-faq .more h2{margin:0 0 8px;font-size:32px;letter-spacing:-.04em;font-weight:900}
.ej-faq .more p{margin:0 0 20px;color:#3d4048;font-size:16px}
.ej-faq .more .acts{justify-content:center}
@media (max-width:640px){.ej-faq .hd{padding:8px 8px 8px 16px}.ej-faq .wm{font-size:22px}.ej-faq .hd .b:not(.cu){display:none}.ej-faq main{padding:50px 18px 30px}.ej-faq summary{font-size:17px;padding:18px 0}.ej-faq .a{padding-right:8px;font-size:15.5px}}
`;

/** FAQ page in the studio style; the same questions as the FAQPage structured data. */
export function StudioFaq({ locale }: { locale: Locale }) {
  const T = studioT(locale);
  const faq = getDict(locale).faq;
  const items = faq.items.filter((_, i) => !SKIP.has(i));
  const more = MORE[locale];
  return (
    <div className="ej-faq" lang={locale}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <header className="hd">
        <a className="wm" href={paths[locale].home}>
          ErreJota
        </a>
        <span className="acts">
          <StudioLangs P={{ locale, page: "faq" }} size="md" />
          <a className="b" href={paths[locale].prices}>
            {T("Ver precios")}
          </a>
          <a className="b" href={paths[locale].home}>
            {T("Volver a la web")}
          </a>
          <a className="b cu" href="https://wa.me/34641959330">
            {T("Pide tu propuesta")}
          </a>
        </span>
      </header>
      <main>
        <h1>{faq.h2}</h1>
        {items.map((f, i) => (
          <details key={i} open={i === 0}>
            <summary>
              <span>{f.q}</span>
              <i aria-hidden="true" />
            </summary>
            <p className="a">
              {f.a}
              {f.links.includes("prices") ? (
                <>
                  {" "}
                  <a href={paths[locale].prices}>{T("Ver precios")} →</a>
                </>
              ) : null}
            </p>
          </details>
        ))}
        <section className="more">
          <h2>{more.h}</h2>
          <p>{more.p}</p>
          <span className="acts">
            <a className="b cu" href="https://wa.me/34641959330">
              WhatsApp +34 641 959 330
            </a>
            <a className="b" href="https://t.me/soy_yaroslav">
              Telegram
            </a>
            <a className="b" href="mailto:mail@erre-jota.com">
              mail@erre-jota.com
            </a>
          </span>
        </section>
      </main>
    </div>
  );
}

/** FAQPage structured data with the questions shown on the page. */
export function studioFaqJsonLd(locale: Locale) {
  const items = getDict(locale).faq.items.filter((_, i) => !SKIP.has(i));
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    }),
  };
}
