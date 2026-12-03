import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { media } from "@/content/media";
import { selectShowreel } from "@/lib/showreel";
import { useSite } from "./SiteContext";

const INTRO_KEY = "ej-intro-seen";
/** Hard ceiling: the clip is 6.3 s, so this only fires if playback never starts. */
const INTRO_MAX_MS = 12000;

function ReelFill({
  label,
  lightbox,
  onReveal,
}: {
  label: string;
  lightbox?: boolean;
  onReveal?: () => void;
}) {
  const s = media.showreel;
  const ref = useRef<HTMLVideoElement>(null);
  // Different files have no SSR src: choose before loading so mobile never
  // starts a desktop download during hydration.
  const [selection, setSelection] = useState(() =>
    s.desktop === s.mobile ? selectShowreel(s, 768) : null,
  );
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const choose = () => setSelection(selectShowreel(s, query.matches ? 767 : 768));
    choose();
    query.addEventListener("change", choose);
    return () => query.removeEventListener("change", choose);
  }, [s]);
  useEffect(() => {
    if (lightbox || !onReveal || !selection?.src) return;
    const v = ref.current;
    if (!v) return;
    if (v.error || v.networkState === 3) onReveal();
    const p = v.play();
    if (p) p.catch(() => onReveal());
  }, [lightbox, onReveal, selection?.src]);
  if (s.desktop || s.mobile) {
    return (
      <div className={lightbox
        ? selection?.vertical
          ? "bg-indigo-900 mx-auto aspect-[9/16] h-[min(85svh,calc((100vw-3rem)*16/9))] max-w-full overflow-hidden rounded-[28px]"
          : "bg-indigo-900 mx-auto aspect-video w-full max-h-[85svh] overflow-hidden rounded-[28px]"
        : "reel-dark size-full"}>
      <video
        key={selection?.src || "pending"}
        ref={ref}
        className={"size-full " + (lightbox ? "object-contain" : "object-cover")}
        autoPlay
        muted={!lightbox}
        controls={lightbox}
        loop={lightbox}
        playsInline
        preload={lightbox ? "metadata" : "auto"}
        poster={s.poster || undefined}
        src={selection?.src || undefined}
        onError={onReveal}
        onEnded={
          lightbox
            ? undefined
            : (e) => {
                const v = e.currentTarget;
                onReveal?.();
                v.loop = true;
                v.currentTime = 0;
                void v.play().catch(() => {});
              }
        }
      />
      </div>
    );
  }
  if (lightbox) {
    return (
      <div className="reel-placeholder relative size-full">
        <span className="glass absolute bottom-4 left-4 rounded-[16px] px-3 py-1.5 text-[13px] font-medium text-ink">
          {label}
        </span>
      </div>
    );
  }
  return <div className="reel-dark size-full" />;
}

/**
 * Opening clip, shown once per session before the showreel. It mounts only
 * after hydration, so a returning visitor never downloads it.
 */
function IntroClip({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [selection] = useState(() =>
    selectShowreel(
      media.intro,
      typeof window !== "undefined" &&
        window.matchMedia("(max-width: 767px)").matches
        ? 767
        : 768,
    ),
  );
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (v.error || v.networkState === 3) onDone();
    const p = v.play();
    if (p) p.catch(() => onDone());
  }, [onDone]);
  if (!selection.src) return null;
  return (
    <video
      ref={ref}
      className="size-full object-cover"
      autoPlay
      muted
      playsInline
      preload="auto"
      src={selection.src}
      onEnded={onDone}
      onError={onDone}
    />
  );
}

export function Hero() {
  const { d } = useSite();
  const [intro, setIntro] = useState(false);
  const timers = useRef<number[]>([]);

  const marqueeRow = (hidden: boolean) => (
    <span className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {d.hero.marquee.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className="font-boska px-[0.4em]">{w}</span>
          <span className="mx-[0.15em] inline-block size-[0.14em] rounded-full bg-mist-300" aria-hidden="true" />
        </span>
      ))}
    </span>
  );

  const finish = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setIntro(false);
    document.documentElement.classList.remove("intro-pending");
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro-pending")) return;
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* ignore */
    }
    window.scrollTo(0, 0);
    setIntro(true);
    timers.current.push(window.setTimeout(finish, INTRO_MAX_MS));
    const skip = () => finish();
    const opts = { once: true, passive: true } as const;
    window.addEventListener("wheel", skip, opts);
    window.addEventListener("touchstart", skip, opts);
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      timers.current.forEach(clearTimeout);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [finish]);

  const reveal = useCallback(() => {
    document.documentElement.classList.remove("hero-quiet");
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("hero-quiet")) return;
    const onScroll = () => window.scrollY > 24 && done();
    const done = () => {
      reveal();
      off();
    };
    const evs = ["wheel", "touchmove", "keydown"] as const;
    const off = () => {
      window.removeEventListener("scroll", onScroll);
      evs.forEach((n) => window.removeEventListener(n, done));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    evs.forEach((n) => window.addEventListener(n, done, { passive: true }));
    return () => {
      off();
      root.classList.remove("hero-quiet");
    };
  }, [reveal]);

  return (
    <>
      <section id="hero" className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
        <div className="hero-media absolute inset-0">
          <ReelFill label={d.hero.placeholder} onReveal={reveal} />
          <div className="hero-shade pointer-events-none absolute inset-x-0 bottom-0 h-[45%]" />
          {!media.showreel.desktop && !media.showreel.mobile && (
            <span className="glass absolute right-4 top-24 rounded-[16px] px-3 py-1.5 text-[13px] font-medium text-ink md:right-6 md:top-28">
              {d.hero.placeholder}
            </span>
          )}
        </div>

        <div
          className={
            "hero-copy absolute inset-x-0 bottom-0 text-primary-foreground transition-opacity duration-700 " +
            (intro ? "opacity-0" : "opacity-100")
          }
        >
          <h1 className="headline mx-auto max-w-[1440px] px-6 pb-3 text-[clamp(34px,7.4vw,110px)] font-semibold md:pb-5">
            <span className="sr-only">{d.hero.sr}</span>
            <span aria-hidden="true" className="block">
              {d.hero.h1_line1}
            </span>
          </h1>
          <div
            className="marquee hero-marquee overflow-hidden whitespace-nowrap pb-8 text-[clamp(20px,2.6vw,38px)] leading-[1.25] text-mist-200 md:pb-10"
            aria-hidden="true"
          >
            <div className="marquee-track flex">
              {marqueeRow(false)}
              {marqueeRow(true)}
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {intro && (
          <motion.div
            key="intro"
            className="fixed inset-0 z-[80] bg-background"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            onClick={finish}
          >
            <IntroClip onDone={finish} />
            <button
              type="button"
              onClick={finish}
              className="glass absolute bottom-6 right-6 z-[81] min-h-11 rounded-full px-4 text-[13px] font-medium uppercase tracking-[0.12em] text-ink"
            >
              {d.intro.skip}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Inline script run before paint: decides whether the intro plays this session. */
export const introGateScript = `try{var p=location.pathname.replace(/\\/$/,'');if(/^(\\/(es|en|de|fr|it|ru))?$/.test(p)&&location.hash!=='#chat'&&!/[?&]plan=/.test(location.search)&&!sessionStorage.getItem('${INTRO_KEY}')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro-pending')}if(/^(\\/(es|en|de|fr|it|ru))?$/.test(p)&&location.hash!=='#chat'&&!/[?&]plan=/.test(location.search)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('hero-quiet')}}catch(e){}`;
