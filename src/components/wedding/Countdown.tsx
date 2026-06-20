import { useEffect, useState } from "react";
import { getTimeRemaining, pad } from "@/lib/wedding-utils";
import { wedding } from "@/config/wedding";

export function Countdown() {
  const target = new Date(wedding.date);
  const [mounted, setMounted] = useState(false);
  const [t, setT] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setMounted(true);
    setT(getTimeRemaining(target));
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
      <div className="mx-auto max-w-3xl px-6 pb-16 pt-8 text-center sm:pb-20 sm:pt-12">
        <h2 className="text-4xl text-ink sm:text-6xl text-balance" style={{ fontFamily: "Great Vibes, cursive" }}>
          The Celebration Begins In
        </h2>
        <div className="gold-divider mx-auto mt-6 w-40" />

        <div className="mt-12 flex items-end justify-center gap-1 sm:gap-4">
          {units.map((u, i) => (
            <div key={u.label} className="flex items-end">
              <div className="flex flex-col items-center">
                <span
                  className="tabular-nums text-4xl font-light text-burgundy sm:text-7xl"
                  style={{ fontFamily: "Cormorant Garamond, serif" }}
                >
                  {mounted ? pad(u.value) : "00"}
                </span>
                <span
                  className="mt-2 text-[10px] tracking-[0.15em] uppercase text-ink/70 sm:text-sm sm:tracking-[0.3em]"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  {u.label}
                </span>
              </div>
              {i < units.length - 1 && (
                <span className="mx-1 pb-4 text-xl text-gold sm:mx-3 sm:pb-8 sm:text-5xl">:</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="torn-top -mt-2 h-10 w-full bg-burgundy" />
    </section>
  );
}

