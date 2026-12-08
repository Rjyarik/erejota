import { useEffect, useRef, useState } from "react";
import { LOCALES, paths, type Locale } from "@/content";

const NAMES: Record<Locale, string> = {
  es: "Español",
  en: "English",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  ru: "Русский",
};

/**
 * Language menu in the studio headers: a small button with the current
 * language that opens a list of the same page in every language.
 * The links stay in the DOM (inside <details>) so crawlers still see them.
 */
export function StudioLangs({
  P,
  size,
}: {
  P: { locale: Locale; page: "home" | "prices" | "faq" };
  size?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDetailsElement>(null);
  const sm = size === "sm";

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <details
      ref={ref}
      open={open}
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
      style={{ position: "relative" }}
    >
      <summary
        aria-label="Idioma · Language"
        style={{
          listStyle: "none",
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          gap: sm ? 4 : 6,
          padding: sm ? "4px 7px" : "9px 12px",
          borderRadius: 3,
          border: `1px solid ${open ? "#b07a43" : "#00000026"}`,
          background: open ? "#f3e7d6" : "#ffffff",
          color: "#16181d",
          font: `700 ${sm ? 11 : 13}px 'Inter Tight', sans-serif`,
          userSelect: "none",
        }}
      >
        <svg width={sm ? 13 : 16} height={sm ? 13 : 16} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        {P.locale.toUpperCase()}
        <svg
          width="9"
          height="9"
          viewBox="0 0 10 10"
          aria-hidden="true"
          style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}
        >
          <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </summary>
      <nav
        aria-label="Idioma · Language"
        style={{
          position: "absolute",
          top: "calc(100% + 6px)",
          right: 0,
          zIndex: 50,
          minWidth: 150,
          display: "flex",
          flexDirection: "column",
          padding: 4,
          borderRadius: 4,
          border: "1px solid #8a5a2b",
          background: "#ffffff",
          backdropFilter: "blur(14px)",
          boxShadow: "0 18px 40px -14px #0004",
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
              display: "flex",
              justifyContent: "space-between",
              gap: 14,
              padding: "9px 12px",
              borderRadius: 3,
              background:
                l === P.locale ? "linear-gradient(160deg, #b07a43, #5e3a1b)" : "transparent",
              color: l === P.locale ? "#fbf3e4" : "#16181d",
              textDecoration: "none",
              font: "600 14px 'Inter Tight', sans-serif",
            }}
          >
            <span>{NAMES[l]}</span>
            <span style={{ opacity: 0.55, fontWeight: 700 }}>{l.toUpperCase()}</span>
          </a>
        ))}
      </nav>
    </details>
  );
}
