import { MessageCircle } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useSite } from "./SiteContext";

export function FloatingChat() {
  const { d, openChat } = useSite();
  const [heroOut, setHeroOut] = useState(false);
  const [chatIn, setChatIn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const chat = document.getElementById("chat");
    if (!hero) setHeroOut(true);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setHeroOut(!e.isIntersecting);
        if (e.target === chat) setChatIn(e.isIntersecting);
      }
    });
    if (hero) io.observe(hero);
    if (chat) io.observe(chat);
    return () => io.disconnect();
  }, []);

  const show = heroOut && !chatIn;
  return (
    <button
      type="button"
      aria-label={d.chat.float_label}
      title={d.chat.float_label}
      onClick={() => openChat()}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={cn(
        "hero-chrome fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full text-indigo-700 transition-[opacity,transform] duration-300",
        show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <span
        aria-hidden="true"
        className="bubble bubble--strong bubble-float inset-0"
        style={{ "--bd": "11s", "--bdl": "-3s" } as CSSProperties}
      />
      <MessageCircle className="relative size-6" />
    </button>
  );
}
