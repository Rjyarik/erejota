import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Cloud = { c: string; w: string; t: string; l: string; d: string; x: string; y: string };
const clouds: Cloud[] = [
  { c: "var(--mist-200)", w: "70vmax", t: "-22%", l: "-16%", d: "72s", x: "8vw", y: "6vh" },
  { c: "var(--mist-300)", w: "44vmax", t: "8%", l: "62%", d: "84s", x: "-7vw", y: "8vh" },
  { c: "var(--lilac-400)", w: "40vmax", t: "48%", l: "-8%", d: "66s", x: "9vw", y: "-5vh" },
  { c: "var(--mist-100)", w: "70vmax", t: "55%", l: "42%", d: "90s", x: "-6vw", y: "-7vh" },
  { c: "var(--mist-200)", w: "34vmax", t: "30%", l: "30%", d: "78s", x: "5vw", y: "9vh" },
  { c: "var(--mist-300)", w: "30vmax", t: "82%", l: "10%", d: "62s", x: "7vw", y: "-6vh" },
];

/** Fixed decorative cloud layer behind the whole page. */
export function Clouds() {
  return (
    <div className="clouds" aria-hidden="true">
      {clouds.map((k, i) => (
        <span
          key={i}
          className="cloud"
          style={
            {
              background: `radial-gradient(circle, ${k.c} 0%, transparent 68%)`,
              width: k.w,
              height: k.w,
              top: k.t,
              left: k.l,
              "--d": k.d,
              "--x": k.x,
              "--y": k.y,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function Sphere({ className, style }: { className?: string; style?: CSSProperties }) {
  const h = [...(className ?? "")].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7);
  const vars = { "--bd": `${8 + (h % 7)}s`, "--bdl": `-${h % 9}s` } as CSSProperties;
  return (
    <span
      aria-hidden="true"
      className={cn("bubble bubble-float pointer-events-none absolute block", className)}
      style={{ ...vars, ...style }}
    />
  );
}

/** Reusable glass material surface. */
export function Glass<T extends ElementType = "div">({
  as,
  className,
  children,
  ...rest
}: { as?: T; className?: string; children?: ReactNode } & Omit<
  React.ComponentPropsWithoutRef<T>,
  "as" | "className"
>) {
  const C = (as ?? "div") as ElementType;
  return (
    <C className={cn("glass rounded-[28px]", className)} {...rest}>
      {children}
    </C>
  );
}

/** Renders [PLACEHOLDER] tokens as visible chips. */
export function WithPlaceholders({ text }: { text: string }) {
  const parts = text.split(/(\[[A-ZÁÉÍÓÚÑ ]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        /^\[.*\]$/.test(p) ? (
          <span
            key={i}
            className="mx-0.5 inline-block rounded-full border border-dashed border-violet-500 bg-mist-100 px-2 py-0.5 font-mono text-[0.85em] text-indigo-700"
          >
            {p}
          </span>
        ) : (
          p
        ),
      )}
    </>
  );
}

/** Soap-bubble layer: bubbles drift through the parent box and bounce off its walls. */
export function FlyingBubbles({ sizes }: { sizes: number[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const els = Array.from(box.children) as HTMLElement[];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scale = () => (window.innerWidth < 768 ? 0.6 : 1);
    let W = box.clientWidth, H = box.clientHeight;
    const st = els.map((_, i) => {
      const s = (sizes[i] ?? 100) * scale();
      const a = Math.random() * Math.PI * 2;
      const v = 22 + Math.random() * 18;
      return { s, x: Math.random() * Math.max(1, W - s), y: Math.random() * Math.max(1, H - s), vx: Math.cos(a) * v, vy: Math.sin(a) * v, p: Math.random() * 6 };
    });
    const place = () => st.forEach((b, i) => {
      els[i]!.style.width = els[i]!.style.height = `${b.s}px`;
      els[i]!.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
    });
    place();
    if (reduce) return;
    const ro = new ResizeObserver(() => {
      W = box.clientWidth; H = box.clientHeight;
      st.forEach((b, i) => { b.s = (sizes[i] ?? 100) * scale(); b.x = Math.min(b.x, W - b.s); b.y = Math.min(b.y, H - b.s); });
    });
    ro.observe(box);
    let last = performance.now(), raf = 0, t = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now; t += dt;
      st.forEach((b) => {
        // gentle air sway
        b.vx += Math.sin(t * 0.7 + b.p) * 4 * dt;
        b.vy += (Math.cos(t * 0.5 + b.p) * 4 - 1.5) * dt;
        const sp = Math.hypot(b.vx, b.vy), target = 30;
        b.vx *= 1 + (target - sp) / sp * 0.02; b.vy *= 1 + (target - sp) / sp * 0.02;
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.x < 0) { b.x = 0; b.vx = Math.abs(b.vx); }
        if (b.x > W - b.s) { b.x = W - b.s; b.vx = -Math.abs(b.vx); }
        if (b.y < 0) { b.y = 0; b.vy = Math.abs(b.vy); }
        if (b.y > H - b.s) { b.y = H - b.s; b.vy = -Math.abs(b.vy); }
      });
      place();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [sizes]);
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {sizes.map((s, i) => (
        <span key={i} className="absolute left-0 top-0 block will-change-transform" style={{ width: s, height: s }}>
          <span className="bubble bubble-float inset-0 block" style={{ "--bd": `${8 + i * 2}s`, "--bdl": `-${i * 3}s` } as CSSProperties} />
        </span>
      ))}
    </div>
  );
}
