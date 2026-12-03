import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useSite } from "./SiteContext";
import { SoundVideo } from "./SoundVideo";

type CinemaVideoProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  src: string;
  poster?: string | undefined;
  vertical?: boolean;
  title: string;
};

/** Enlarges a portfolio video over a dimmed page, while keeping the cover cards uniform. */
export function CinemaVideo({ open, onOpenChange, src, poster, vertical = false, title }: CinemaVideoProps) {
  const { d } = useSite();
  const [detected, setDetected] = useState<boolean | null>(null);
  const isVertical = detected ?? vertical;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "overflow-hidden rounded-[28px] border-white/40 bg-ink p-0 shadow-2xl",
          isVertical
            ? "aspect-[9/16] h-[85dvh] max-h-[85dvh] w-auto max-w-[92vw]"
            : "aspect-video max-h-[85dvh] w-[min(1100px,92vw)] max-w-none",
        )}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{d.formats.play}</DialogDescription>
        {open && (
          <SoundVideo
            src={src}
            poster={poster}
            autoPlay
            controls
            playsInline
            preload="metadata"
            onLoadedMetadata={(e) => setDetected(e.currentTarget.videoHeight > e.currentTarget.videoWidth)}
            className="size-full object-contain"
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
