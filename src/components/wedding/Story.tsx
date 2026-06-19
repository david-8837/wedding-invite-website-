import { motion } from "motion/react";
import { wedding } from "@/config/wedding";

export function Story() {
  return (
    <section className="relative bg-burgundy text-ivory">
      <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
        <div className="text-center">
          <h2 className="text-5xl sm:text-6xl" style={{ fontFamily: "Great Vibes, cursive" }}>
            Our Story
          </h2>
          <div className="gold-divider mx-auto mt-6 w-32" />
        </div>

        <ol className="relative mt-16">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-transparent via-gold to-transparent sm:left-1/2 sm:-translate-x-1/2" />
          {wedding.story.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.05 }}
              className="relative mb-12 grid grid-cols-[2rem_1fr] gap-4 sm:grid-cols-2 sm:gap-12 sm:[&:nth-child(even)]:[direction:rtl]"
            >
              <div className="sm:[direction:ltr] sm:flex sm:items-center sm:justify-end sm:[&:nth-child(even)_&]:justify-start">
                <div className="hidden h-40 w-full max-w-[200px] overflow-hidden rounded-sm border border-gold/40 sm:block">
                  <div className="h-full w-full bg-gradient-to-br from-wine to-burgundy/60" />
                </div>
              </div>
              <div className="sm:[direction:ltr]">
                <div className="absolute left-4 -translate-x-1/2 sm:left-1/2">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-gold text-burgundy shadow-lg">
                    <span className="text-base">{s.icon}</span>
                  </span>
                </div>
                <div className="pl-8 sm:pl-0">
                  <p className="text-xs tracking-[0.3em] uppercase text-gold" style={{ fontFamily: "Playfair Display, serif" }}>
                    {s.date}
                  </p>
                  <h3 className="mt-1 text-3xl text-ivory sm:text-4xl" style={{ fontFamily: "Great Vibes, cursive" }}>
                    {s.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ivory/85" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                    {s.text}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
