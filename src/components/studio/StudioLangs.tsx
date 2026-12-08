import { LOCALES, paths, type Locale } from "@/content";

const NAMES: Record<Locale, string> = {
  es: "ES",
  en: "EN",
  de: "DE",
  fr: "FR",
  it: "IT",
  ru: "RU",
};

/** Language links in the studio footers; same page in every language. */
export function StudioLangs({ P }: { P: { locale: Locale; page: "home" | "prices" } }) {
  return (
    <nav
      aria-label="Idioma · Language"
      style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: 6,
        marginBottom: 28,
      }}
    >
      {LOCALES.map((l) => (
        <a
          key={l}
          href={paths[l][P.page]}
          hrefLang={l}
          lang={l}
          aria-current={l === P.locale ? "page" : undefined}
          style={{
            minWidth: 40,
            padding: "8px 10px",
            borderRadius: 3,
            border: `1px solid ${l === P.locale ? "#b07a43" : "#ffffff2e"}`,
            background:
              l === P.locale ? "linear-gradient(160deg, #b07a43, #5e3a1b)" : "transparent",
            color: "#f4ecdc",
            textDecoration: "none",
            font: "700 13px 'Inter Tight', sans-serif",
          }}
        >
          {NAMES[l]}
        </a>
      ))}
    </nav>
  );
}
