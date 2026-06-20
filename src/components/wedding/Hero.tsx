import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { wedding } from "@/config/wedding";
import { PetalRain } from "./PetalRain";
import { MusicToggle } from "./MusicToggle";
import heroBg from "@/assets/wedding/hero-chateau.jpg";
import floral from "@/assets/wedding/floral-border.png";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-burgundy text-ivory">
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <img
          src={heroBg}
          alt=""
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-burgundy/40 to-burgundy" />
      </motion.div>

      <PetalRain count={20} />

      <div className="relative z-10 flex min-h-[100svh] flex-col items-center px-6 pt-20 pb-40 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.2 }}
          className="text-3xl text-ivory/95 sm:text-4xl"
          style={{ fontFamily: "Great Vibes, cursive" }}
        >
          Wedding Day
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.5 }}
          className="mt-2 text-xl tracking-[0.3em] text-ivory/90 sm:text-2xl"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          {wedding.dateLabel}
        </motion.p>

        <div className="flex-1" />

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, delay: 0.8 }}
          className="flex flex-col items-center justify-center text-[clamp(3.5rem,16vw,8rem)] leading-none text-ivory"
          style={{ fontFamily: "Great Vibes, cursive", textShadow: "0 4px 30px rgba(0,0,0,0.4)" }}
        >
          <span>{wedding.groom}</span>
          <span className="gold-shimmer-text relative z-10 my-1 block text-[0.6em] sm:my-3">&amp;</span>
          <span className="relative z-0">{wedding.bride}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1.6 }}
          className="mt-6 text-sm tracking-[0.4em] uppercase text-ivory/80"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Save the Date
        </motion.p>

        {/* Scroll down indicator */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span
              className="text-xs tracking-[0.3em] uppercase text-ivory/50"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Scroll
            </span>
            <svg width="16" height="24" viewBox="0 0 16 24" fill="none" className="text-ivory/40">
              <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.5" />
              <motion.circle
                cx="8"
                cy="8"
                r="2"
                fill="currentColor"
                animate={{ cy: [7, 14, 7] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </svg>
          </motion.div>
        </motion.div>

        <div className="flex-1" />
      </div>
    </section>
  );
}
