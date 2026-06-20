import { wedding } from "@/config/wedding";
import { motion } from "motion/react";

export function Schedule() {
  const scheduleItems = [
    { time: "14:00", label: "Wedding Ceremony" },
    { time: "15:00", label: "Cocktail Hour" },
    { time: "18:00", label: "Dinner" },
    { time: "20:00", label: "Party" },
  ];

  return (
    <section className="relative bg-burgundy text-ivory">
      <div className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
        <h2 className="text-center text-5xl sm:text-6xl" style={{ fontFamily: "Great Vibes, cursive" }}>
          Schedule of Events
        </h2>
        <div className="gold-divider mx-auto mt-6 w-32" />

        <ol className="relative mt-16 pb-12">
          {/* Straight vertical line */}
          <div className="absolute left-[92px] sm:left-1/2 top-4 bottom-0 w-px -translate-x-1/2 bg-ivory/30" />
          
          {scheduleItems.map((s, i) => (
            <motion.li
              key={s.time}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className="relative grid grid-cols-[70px_auto_1fr] sm:grid-cols-[1fr_auto_1fr] items-center gap-4 py-6"
            >
              <span
                className="text-right text-2xl font-light sm:text-4xl"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                {s.time}
              </span>
              
              <span className="relative flex h-8 w-8 items-center justify-center">
                {i === 0 ? (
                  // White flower icon for first event
                  <span className="absolute z-10 text-2xl drop-shadow-md">💮</span>
                ) : (
                  // Simple dot for rest
                  <span className="absolute z-10 h-2 w-2 rounded-full bg-ivory shadow-sm" />
                )}
              </span>

              <span
                className="text-left text-lg sm:text-2xl"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                {s.label}
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
      <div className="torn-top -mt-2 h-10 w-full bg-cream" />
    </section>
  );
}

