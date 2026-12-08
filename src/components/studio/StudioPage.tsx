import { useEffect, useMemo, useState } from "react";
import { paths, type Locale } from "@/content";
import { Main, MainCss } from "./gen/Main";
import { Mobile, MobileCss } from "./gen/Mobile";
import { Precios, PreciosCss } from "./gen/Precios";
import { CharacterCss } from "./gen/Character";
import { studioT } from "./i18n";

// The design was drawn with browser defaults; undo the site-wide Tailwind base inside the studio pages.
const RESET = `
.ej-studio summary::-webkit-details-marker{display:none}
.ej-studio,.ej-studio *,.ej-studio *::before,.ej-studio *::after{box-sizing:content-box}
.ej-studio :where(h1){font-size:2em;font-weight:bold;margin:.67em 0;font-family:inherit}
.ej-studio :where(h2){font-size:1.5em;font-weight:bold;margin:.83em 0;font-family:inherit}
.ej-studio :where(h3){font-size:1.17em;font-weight:bold;margin:1em 0;font-family:inherit}
.ej-studio :where(p){margin:1em 0}
.ej-studio :where(ul){list-style:disc;padding-left:40px;margin:1em 0}
.ej-studio :where(img,svg,video,iframe){display:inline;vertical-align:baseline;max-width:none}
.ej-studio :where(a){text-decoration:underline}
.ej-studio :where(button,input,textarea){font:inherit;color:inherit}
.ej-studio [id]{scroll-margin-top:0}
html:has(.ej-studio){scroll-behavior:auto;background:#ffffff}
body:has(.ej-studio){margin:0;background:#ffffff;color:#16181d}
.ej-m{position:fixed;inset:0;overflow:hidden;background:#ffffff}
.ej-m>.ej-z{zoom:var(--z,1);width:390px;height:calc(100dvh / var(--z,1));margin:0 auto}
.ej-m>.ej-z>div{height:100%!important;width:390px!important}
@media (max-width:820px){.ej-desk-wait{visibility:hidden}}
`;

const PRICES_CSS = { __html: RESET + PreciosCss };

const DEMO = (l: Locale) =>
  `https://estudio3d.prestongris.com/portfolio/demo/?lang=${l === "es" ? "es" : "en"}`;
const HOTEL = (l: Locale) =>
  `https://estudio3d.prestongris.com/hoteles/?lang=${l === "es" ? "es" : "en"}`;

function useMobile() {
  const [m, setM] = useState<boolean | null>(null);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 820px)");
    const on = () => setM(q.matches);
    on();
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  return m;
}

function useZoom(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const on = () =>
      document.documentElement.style.setProperty(
        "--z",
        String(Math.min(1.4, window.innerWidth / 390)),
      );
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, [active]);
}

/** The home page: desktop layout on the server and on wide screens, the phone layout on narrow screens. */
export function StudioHome({ locale }: { locale: Locale }) {
  const T = studioT(locale);
  const P = {
    locale,
    page: "home" as const,
    home: paths[locale].home,
    prices: paths[locale].prices,
    faq: paths[locale].faq,
    demo: DEMO(locale),
    hotel: HOTEL(locale),
  };
  const mobile = useMobile();
  useZoom(mobile === true);
  const css = useMemo(
    () => ({ __html: RESET + CharacterCss + (mobile ? MobileCss : MainCss) }),
    [mobile],
  );
  return (
    <div className="ej-studio">
      <style
        dangerouslySetInnerHTML={{ __html: RESET + CharacterCss + (mobile ? MobileCss : MainCss) }}
      />
      {mobile ? (
        <div className="ej-m">
          <div className="ej-z">
            <Mobile T={T} P={P} />
          </div>
        </div>
      ) : (
        <div className={mobile === null ? "ej-desk-wait" : undefined}>
          <Main T={T} P={P} />
        </div>
      )}
    </div>
  );
}

/** The pricing page. */
export function StudioPrices({ locale }: { locale: Locale }) {
  const T = studioT(locale);
  const P = {
    locale,
    page: "prices" as const,
    home: paths[locale].home,
    prices: paths[locale].prices,
    faq: paths[locale].faq,
    demo: DEMO(locale),
    hotel: HOTEL(locale),
  };
  return (
    <div className="ej-studio">
      <style dangerouslySetInnerHTML={PRICES_CSS} />
      <Precios T={T} P={P} />
    </div>
  );
}
