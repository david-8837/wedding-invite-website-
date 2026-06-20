import { useEffect, useMemo, useState } from "react";

type Petal = {
  id: number;
  left: number;
  duration: number;
  delay: number;
  drift: number;
  size: number;
  colorClass: string;
  shapeClass: string;
  swayDuration: number;
  spin: number;
};

const SHAPES = ["", "shape-1", "shape-2", "shape-3"];
const COLORS = ["", "", "", "ivory", "ivory", "pink"]; // weighted: mostly burgundy, some ivory, few pink

export function PetalRain({ count = 18 }: { count?: number }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reduce count on small screens for performance
  const effectiveCount = useMemo(() => {
    if (!mounted) return 0;
    return window.innerWidth < 640 ? Math.min(count, 12) : count;
  }, [count, mounted]);

  const petals = useMemo<Petal[]>(
    () => {
      if (!mounted) return [];
      return Array.from({ length: effectiveCount }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        duration: 12 + Math.random() * 14,
        delay: -Math.random() * 20,
        drift: -60 + Math.random() * 120,
        size: 10 + Math.random() * 14,
        colorClass: COLORS[Math.floor(Math.random() * COLORS.length)]!,
        shapeClass: SHAPES[Math.floor(Math.random() * SHAPES.length)]!,
        swayDuration: 3 + Math.random() * 4,
        spin: Math.random() < 0.5 ? 360 : -360,
      }));
    },
    [effectiveCount, mounted],
  );

  // Pause when tab hidden — saves battery
  useEffect(() => {
    if (!mounted) return;
    const handler = () => {
      document.documentElement.style.setProperty(
        "--petal-play",
        document.hidden ? "paused" : "running",
      );
    };
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {petals.map((p) => (
        <span
          key={p.id}
          className={`petal ${p.colorClass} ${p.shapeClass}`.trim()}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s, ${p.swayDuration}s`,
            animationDelay: `${p.delay}s, ${p.delay * 0.5}s`,
            animationPlayState: "var(--petal-play, running)" as React.CSSProperties["animationPlayState"],
            ["--drift" as never]: `${p.drift}px`,
            ["--spin" as never]: `${p.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}

