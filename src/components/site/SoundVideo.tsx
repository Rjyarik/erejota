import { Volume2, VolumeX } from "lucide-react";
import { useRef, useState, type VideoHTMLAttributes } from "react";
import { useSite } from "./SiteContext";

type V = HTMLVideoElement & { mozHasAudio?: boolean; webkitAudioDecodedByteCount?: number; audioTracks?: { length: number } };

/** Video that always starts muted; shows a sound toggle (off by default) when the file has audio. */
export function SoundVideo({ className, ...props }: VideoHTMLAttributes<HTMLVideoElement>) {
  const { d } = useSite();
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [hasAudio, setHasAudio] = useState(false);
  const check = () => {
    const v = ref.current as V | null;
    if (!v || hasAudio) return;
    if (v.mozHasAudio || (v.webkitAudioDecodedByteCount ?? 0) > 0 || (v.audioTracks?.length ?? 0) > 0) setHasAudio(true);
  };
  return (
    <>
      <video
        ref={ref}
        {...props}
        className={className}
        muted={muted}
        onLoadedData={check}
        onTimeUpdate={check}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />
      {hasAudio && (
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-pressed={!muted}
          className="glass absolute right-3 top-3 z-20 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[13px] font-semibold text-ink"
        >
          {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
          {muted ? d.formats.sound_off : d.formats.sound_on}
        </button>
      )}
    </>
  );
}
