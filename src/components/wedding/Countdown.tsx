import { useEffect, useState } from "react";
import { getTimeRemaining, pad } from "@/lib/wedding-utils";
import { wedding } from "@/config/wedding";

export function Countdown() {
  const target = new Date(wedding.date);
  const [t, setT] = useState(() => getTimeRemaining(target));

  useEffect(() => {
    const id = setInterval(() => setT(getTimeRemaining(target)), 1000);
    return () => clearInterval(id);
  }, [target.getTime()]);

  const units = [
    { label: "Days", value: t.days },
    { label: "Hours", value: t.hours },
    { label: "Minutes", value: t.minutes },
    { label: "Seconds", value: t.seconds },
  ];

  return (
    <section className="relative bg-cream text-ink">
      <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
        <h2 className="text-5xl text-ink sm:text-6xl" style={{ fontFamily: "Great Vibes, cursive" }}>
          The Celebration Begins In
        </h2>
        <div className="gold-divider mx-auto mt-6 w-40" />

        <div className="mt-12 flex items-end justify-center gap-1 sm:gap-4">
          {units.map((u, i) => (
            <div key={u.label} className="flex items-end">
              <div className="flex flex-col items-center">
                <span
                  className="tabular-nums text-5xl font-light text-burgundy sm:text-7xl"
                  style={{ fontFamily: "Cormorant Garamond, serif" }}
                >
                  {pad(u.value)}
                </span>
                <span
                  className="mt-2 text-xs tracking-[0.3em] uppercase text-ink/70 sm:text-sm"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  {u.label}
                </span>
              </div>
              {i < units.length - 1 && (
                <span className="mx-1 pb-8 text-3xl text-gold sm:mx-3 sm:text-5xl">:</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="torn-top -mt-2 h-10 w-full bg-burgundy" />
    </section>
  );
}
