import { useEffect, useRef, useState } from "react";
import { Music2, VolumeX } from "lucide-react";

// Royalty-free romantic instrumental (Bensound — Romantic). Swap freely.
const TRACK_URL = "https://www.bensound.com/bensound-music/bensound-romantic.mp3";

export function MusicToggle({ autoStart }: { autoStart: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!autoStart) return;
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0.35;
    a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [autoStart]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      a.volume = 0.35;
      a.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={TRACK_URL} loop preload="none" />
      <button
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-burgundy text-ivory shadow-[0_8px_24px_-6px_rgba(115,0,33,0.6)] ring-1 ring-gold/40 transition hover:scale-105"
      >
        {playing ? <Music2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      </button>
    </>
  );
}
