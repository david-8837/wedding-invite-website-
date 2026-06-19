import { wedding } from "@/config/wedding";
import { motion } from "motion/react";

export function Schedule() {
  return (
    <section className="relative bg-cream text-ink">
      <div className="torn-bottom -mt-2 h-10 w-full bg-burgundy" />
      <div className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
        <h2 className="text-center text-5xl text-ink sm:text-6xl" style={{ fontFamily: "Great Vibes, cursive" }}>
          Schedule of Events
        </h2>
        <div className="gold-divider mx-auto mt-6 w-32" />

        <ol className="relative mt-16">
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-gold/0 via-gold to-gold/0" />
          {wedding.schedule.map((s, i) => (
            <motion.li
              key={s.time}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-6"
            >
              <span
                className="text-right text-3xl font-light text-burgundy sm:text-4xl"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                {s.time}
              </span>
              <span
                className="block h-3 w-3 rotate-45 border border-gold bg-cream shadow"
                aria-hidden
              />
              <span
                className="text-left text-xl text-ink sm:text-2xl"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                {s.label}
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
      <div className="torn-top -mt-2 h-10 w-full bg-burgundy" />
    </section>
  );
}
