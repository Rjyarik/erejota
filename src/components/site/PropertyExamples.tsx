import { ArrowLeft, ArrowRight, Maximize, Minus, Play, Plus, RotateCcw, X } from "lucide-react";
import { SoundVideo } from "./SoundVideo";
import { useEffect, useRef, useState } from "react";
import type { Viewer } from "@photo-sphere-viewer/core";
import { Button } from "@/components/ui/button";
import { propertyMedia } from "@/content/property-media";
import { useSite } from "./SiteContext";

function Panorama() {
  const { d } = useSite();
  const c = d.formats.property;
  const host = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const viewer = useRef<Viewer | null>(null);
  const [active, setActive] = useState(false);
  const [room, setRoom] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    setStatus("loading");
    void import("@photo-sphere-viewer/core").then(({ Viewer: SphereViewer }) => {
      if (cancelled || !host.current) return;
      const instance = new SphereViewer({
        container: host.current,
        panorama: propertyMedia.rooms[0],
        navbar: false,
        keyboard: "always",
        mousewheel: false,
        defaultYaw: "-120deg",
        defaultZoomLvl: 25,
        loadingTxt: c.loading,
        lang: { loadError: c.error },
      });
      viewer.current = instance;
      instance.addEventListener("ready", () => { if (!cancelled) setStatus("ready"); });
      instance.addEventListener("panorama-error", () => { if (!cancelled) setStatus("error"); });
    }).catch(() => { if (!cancelled) setStatus("error"); });
    return () => { cancelled = true; viewer.current?.destroy(); viewer.current = null; };
  }, [active, c.error, c.loading]);

  async function chooseRoom(index: number) {
    const url = propertyMedia.rooms[index];
    if (!url || !viewer.current) return;
    setRoom(index);
    setStatus("loading");
    try {
      await viewer.current.setPanorama(url, { transition: false });
      setStatus("ready");
    } catch { setStatus("error"); }
  }

  function rotate(direction: number) {
    const instance = viewer.current;
    if (!instance) return;
    const position = instance.getPosition();
    instance.rotate({ yaw: position.yaw + direction * Math.PI / 8, pitch: position.pitch });
  }

  return <article>
    <h3 className="mb-5 text-[24px] font-semibold">{c.tour}</h3>
    <div ref={frame} className="relative aspect-[4/3] min-h-[300px] overflow-hidden rounded-[28px] bg-mist-100 md:aspect-[16/9] md:max-h-[620px]">
      {!active && <>
        <img src={propertyMedia.rooms[0]} alt={c.rooms[0]} loading="lazy" className="absolute inset-0 size-full object-cover" />
        <Button variant="secondary" className="glass absolute left-1/2 top-1/2 min-h-12 -translate-x-1/2 -translate-y-1/2 rounded-full px-6" onClick={() => setActive(true)}><Maximize />{c.openTour}</Button>
      </>}
      {active && <>
        <div ref={host} className="absolute inset-0" />
        {status !== "ready" && <div role="status" className="glass absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl px-5 py-3 text-center">
          {status === "error" ? <Button variant="ghost" onClick={() => void chooseRoom(room)}><RotateCcw />{c.retry}</Button> : c.loading}
        </div>}
        <div className="glass absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1 rounded-full p-1">
          <Button variant="ghost" size="icon" className="size-11 rounded-full" aria-label={c.left} title={c.left} onClick={() => rotate(-1)}><ArrowLeft /></Button>
          <Button variant="ghost" size="icon" className="size-11 rounded-full" aria-label={c.right} title={c.right} onClick={() => rotate(1)}><ArrowRight /></Button>
          <Button variant="ghost" size="icon" className="size-11 rounded-full" aria-label={c.zoomOut} title={c.zoomOut} onClick={() => { const v = viewer.current; if (v) v.zoom(Math.max(0, v.getZoomLevel() - 10)); }}><Minus /></Button>
          <Button variant="ghost" size="icon" className="size-11 rounded-full" aria-label={c.zoomIn} title={c.zoomIn} onClick={() => { const v = viewer.current; if (v) v.zoom(Math.min(100, v.getZoomLevel() + 10)); }}><Plus /></Button>
          <Button variant="ghost" size="icon" className="size-11 rounded-full" aria-label={c.fullscreen} title={c.fullscreen} onClick={() => { if (document.fullscreenElement) void document.exitFullscreen(); else void frame.current?.requestFullscreen(); }}><Maximize /></Button>
        </div>
      </>}
    </div>
    <div role="group" aria-label={c.tour} className="mt-4 flex flex-wrap gap-2">
      {c.rooms.map((label, index) => <Button key={label} variant={room === index ? "default" : "outline"} className="min-h-11 rounded-full px-5" aria-pressed={room === index} disabled={!active || status === "loading"} onClick={() => void chooseRoom(index)}>{label}</Button>)}
    </div>
  </article>;
}

function Comparison({ index }: { index: 0 | 1 }) {
  const { d } = useSite();
  const c = d.formats.property;
  const [amount, setAmount] = useState(50);
  const [empty, furnished] = propertyMedia.comparisons[index];
  return <figure>
    <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-mist-100">
      <img src={empty} alt={c.empty} loading="lazy" className="absolute inset-0 size-full object-contain" />
      <img src={furnished} alt={c.furnished} loading="lazy" className="absolute inset-0 size-full object-contain" style={{ clipPath: `inset(0 ${100 - amount}% 0 0)` }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary" style={{ left: `${amount}%` }} />
      <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-xs">{c.furnished}</span>
      <span className="glass absolute right-3 top-3 rounded-full px-3 py-1 text-xs">{c.empty}</span>
    </div>
    <input type="range" min="0" max="100" value={amount} onChange={e => setAmount(Number(e.target.value))} aria-label={`${c.compare} · ${c.properties[index]}`} className="mt-3 h-11 w-full cursor-ew-resize accent-primary" />
    <figcaption className="text-[18px] font-medium">{c.properties[index]}</figcaption>
  </figure>;
}

export function PropertyExamples() {
  const { d, locale } = useSite();
  const c = d.formats.property;
  const [playing, setPlaying] = useState(false);
  const [widget, setWidget] = useState(false);
  const widgetFrame = useRef<HTMLDivElement>(null);
  return <div className="mt-24 border-t border-hairline pt-16">
    <h2 className="headline max-w-[22ch] text-[36px] md:text-[60px]">{c.h2}</h2>
    <p className="mb-10 mt-4 text-sm text-muted-foreground"><a href="https://estudio3d.prestongris.com/portfolio/#servicios" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{c.source}</a></p>
    <Panorama />
    <h3 className="mb-6 mt-14 text-[26px] font-semibold">{c.staging}</h3>
    <div className="grid gap-8 md:grid-cols-2"><Comparison index={0} /><Comparison index={1} /></div>
    <div className="mt-14 grid gap-10 md:grid-cols-2">
      <article>
        <h3 className="mb-5 text-[24px] font-semibold">{c.model}</h3>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-mist-100">
          {playing ? <SoundVideo src={propertyMedia.modelVideo} poster={propertyMedia.modelCover} controls autoPlay playsInline preload="none" className="size-full object-contain" /> : <>
            <img src={propertyMedia.modelCover} alt={c.model} loading="lazy" className="size-full object-contain" />
            <Button variant="secondary" size="icon" aria-label={c.play} title={c.play} className="glass absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full" onClick={() => setPlaying(true)}><Play className="fill-current" /></Button>
          </>}
        </div>
      </article>
      <article><h3 className="mb-5 text-[24px] font-semibold">{c.render}</h3><img src={propertyMedia.render} alt={c.render} loading="lazy" className="aspect-[4/3] w-full rounded-[28px] object-cover" /></article>
    </div>
    <article className="mt-16">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4"><h3 className="text-[24px] font-semibold">{c.widget}</h3>
        {widget && <div className="flex gap-2"><Button variant="outline" size="icon" className="size-11 rounded-full" title={c.fullscreen} aria-label={c.fullscreen} onClick={() => void widgetFrame.current?.requestFullscreen()}><Maximize /></Button><Button variant="outline" size="icon" className="size-11 rounded-full" title={c.closeWidget} aria-label={c.closeWidget} onClick={() => setWidget(false)}><X /></Button></div>}
      </div>
      <div ref={widgetFrame} className="relative h-[640px] max-h-[85svh] min-h-[440px] overflow-hidden rounded-[28px] bg-mist-100 md:h-[760px]">
        {widget ? <iframe src={`/widgets/altezza/index.html?lang=${locale}`} title={c.widget} className="size-full border-0" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" allow="fullscreen; autoplay" referrerPolicy="no-referrer" /> : <>
          <img src={propertyMedia.render} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <Button variant="secondary" className="glass absolute left-1/2 top-1/2 min-h-12 -translate-x-1/2 -translate-y-1/2 rounded-full px-6" onClick={() => setWidget(true)}><Play />{c.openWidget}</Button>
        </>}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{c.modelNote}</p>
    </article>
  </div>;
}