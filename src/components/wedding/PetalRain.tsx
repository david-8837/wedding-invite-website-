import { useEffect, useMemo } from "react";

type Petal = { id: number; left: number; duration: number; delay: number; drift: number; size: number; ivory: boolean };

export function PetalRain({ count = 18 }: { count?: number }) {
  const petals = useMemo<Petal[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        duration: 12 + Math.random() * 14,
        delay: -Math.random() * 20,
        drift: -60 + Math.random() * 120,
        size: 10 + Math.random() * 14,
        ivory: Math.random() < 0.35,
      })),
    [count],
  );

  // Pause when tab hidden — saves battery
  useEffect(() => {
    const handler = () => {
      document.documentElement.style.setProperty(
        "--petal-play",
        document.hidden ? "paused" : "running",
      );
    };
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {petals.map((p) => (
        <span
          key={p.id}
          className={`petal ${p.ivory ? "ivory" : ""}`}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            animationPlayState: "var(--petal-play, running)" as React.CSSProperties["animationPlayState"],
            ["--drift" as never]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
