import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Purpose } from "@/content/works";
import { driveWebVideos } from "@/content/drive-web";
import { useSite } from "./SiteContext";
import { CinemaVideo } from "./CinemaVideo";

type Item = { id: string; name: string; kind: "video" | "image"; thumb: boolean; purpose: Purpose };

function Tile({ item }: { item: Item }) {
  const { d } = useSite();
  const [playing, setPlaying] = useState(false);
  const src = `/api/public/drive-media/${item.id}`;
  const cover = item.thumb ? `${src}?thumb=1` : undefined;
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-mist-100">
      {item.kind === "image" ? (
        <img src={src} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
      ) : (
        <>
          {cover && <img src={cover} alt="" loading="lazy" decoding="async" className="size-full object-cover" />}
          <button type="button" onClick={() => setPlaying(true)} aria-label={d.drive.play} className="group absolute inset-0 size-full">
            <span className="glass absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-ink transition-transform group-hover:scale-105" aria-hidden="true">
              <Play className="ml-1 size-6 fill-current" />
            </span>
          </button>
          <CinemaVideo open={playing} onOpenChange={setPlaying} src={driveWebVideos[item.id] ?? src} poster={cover} title={d.formats.purposes[item.purpose]} />
        </>
      )}
      <span className="glass absolute bottom-3 left-3 z-10 rounded-[16px] px-3 py-1 text-[12px] font-medium text-ink">
        {d.formats.purposes[item.purpose]}
      </span>
    </div>
  );
}

/** Files from the studio's Google Drive folder, rendered as extra cards in the portfolio scroller; new uploads appear within ~10 minutes. */
export function DriveTiles() {
  const ref = useRef<HTMLSpanElement>(null);
  const [items, setItems] = useState<Item[]>([]);
  useEffect(() => {
    // Watch the scroller itself: the sentinel sits far to the right, outside the viewport.
    const el = ref.current?.parentElement;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      fetch("/api/public/drive")
        .then((r) => r.json() as Promise<{ items: Item[] }>)
        .then((j) => setItems(j.items ?? []))
        .catch(() => setItems([]));
    }, { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <>
      {items.map((i) => (
        <div key={i.id} className="w-[62vw] max-w-[320px] shrink-0 snap-start md:w-[300px]">
          <Tile item={i} />
        </div>
      ))}
      <span ref={ref} className="w-px shrink-0" aria-hidden="true" />
    </>
  );
}
