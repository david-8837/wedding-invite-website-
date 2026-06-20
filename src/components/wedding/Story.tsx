import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";
import { wedding } from "@/config/wedding";
import { Flower2 } from "lucide-react";

export function Story() {
  const containerRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const springY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const top = useTransform(springY, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative bg-burgundy text-ivory">
      <div className="mx-auto max-w-3xl px-6 py-12 sm:py-20">
        <div className="text-center">
          <h2 className="text-4xl sm:text-6xl text-balance" style={{ fontFamily: "Great Vibes, cursive" }}>
            Our Story
          </h2>
          <div className="gold-divider mx-auto mt-3 w-32 sm:mt-6" />
        </div>

        <ol className="relative mt-6 sm:mt-10">
          {/* Scroll Track Container */}
          <div ref={containerRef} className="absolute left-4 top-8 bottom-16 w-px sm:left-1/2 sm:-translate-x-1/2">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold to-transparent" />
            
            <motion.div
              className="absolute left-0 z-20 -translate-x-1/2 -translate-y-1/2"
              style={{ top }}
            >
              <div className="grid h-8 w-8 place-items-center rounded-full bg-burgundy">
                <Flower2 className="h-5 w-5 text-gold" strokeWidth={2} />
              </div>
            </motion.div>
          </div>

          {wedding.story.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="relative mb-2 last:mb-0 grid grid-cols-[2rem_1fr] gap-3 sm:mb-4 sm:last:mb-0 sm:grid-cols-2 sm:gap-6 sm:[&:nth-child(even)]:[direction:rtl]"
            >
              <div className="sm:[direction:ltr] sm:flex sm:items-center sm:justify-end sm:[&:nth-child(even)_&]:justify-start">
                <div className="hidden h-24 w-full max-w-[140px] overflow-hidden rounded-sm border border-gold/40 sm:block">
                  <div className="h-full w-full bg-gradient-to-br from-wine to-burgundy/60" />
                </div>
              </div>
              <div className="sm:[direction:ltr]">
                <div className="pl-5 sm:pl-0">
                  <p className="text-xs tracking-[0.15em] uppercase text-gold sm:text-sm sm:tracking-[0.3em]" style={{ fontFamily: "Playfair Display, serif" }}>
                    {s.date}
                  </p>
                  <h3 className="text-3xl leading-none text-ivory sm:text-4xl" style={{ fontFamily: "Great Vibes, cursive" }}>
                    {s.title}
                  </h3>
                  <p className="mt-1 text-base leading-snug text-ivory/85 sm:mt-2 sm:text-lg" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                    {s.text}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
      <div className="torn-top -mt-2 h-10 w-full bg-cream" />
    </section>
  );
}
