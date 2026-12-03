import { useCallback, useEffect, useRef, useState } from "react";

/** Voice input: records with MediaRecorder, transcribes on the server (Whisper). */
export function useSpeech(lang: string, onText: (t: string) => void) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const rec = useRef<MediaRecorder | null>(null);
  const cb = useRef(onText);
  cb.current = onText;

  useEffect(() => {
    setSupported(typeof MediaRecorder !== "undefined" && !!navigator.mediaDevices?.getUserMedia);
  }, []);

  const stop = useCallback(() => {
    if (rec.current?.state === "recording") rec.current.stop();
  }, []);

  const start = useCallback(async () => {
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      return;
    }
    const r = new MediaRecorder(stream);
    const chunks: Blob[] = [];
    r.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    r.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      setListening(false);
      const blob = new Blob(chunks, { type: r.mimeType || "audio/webm" });
      if (!blob.size) return;
      try {
        const res = await fetch(`/api/public/transcribe?lang=${lang}`, {
          method: "POST",
          headers: { "Content-Type": blob.type },
          body: blob,
        });
        if (!res.ok) return;
        const j = (await res.json()) as { text?: string };
        if (j.text) cb.current(j.text);
      } catch {
        /* ignore */
      }
    };
    rec.current = r;
    r.start();
    setListening(true);
    setTimeout(() => r.state === "recording" && r.stop(), 60_000);
  }, [lang]);

  useEffect(() => () => {
    if (rec.current?.state === "recording") rec.current.stop();
  }, []);

  return { supported, listening, start, stop };
}
