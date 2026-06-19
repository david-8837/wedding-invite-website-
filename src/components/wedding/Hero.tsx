import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { wedding } from "@/config/wedding";
import { PetalRain } from "./PetalRain";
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
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-burgundy/80" />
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
          className="text-[clamp(3.5rem,16vw,8rem)] leading-[0.85] text-ivory"
          style={{ fontFamily: "Great Vibes, cursive", textShadow: "0 4px 30px rgba(0,0,0,0.4)" }}
        >
          {wedding.groom}
          <span className="mx-2 text-gold">&</span>
          <br />
          {wedding.bride}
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

        <div className="flex-1" />
      </div>

      <img
        src={floral}
        alt=""
        className="pointer-events-none absolute -bottom-2 left-0 right-0 z-10 w-full select-none"
        loading="lazy"
      />
    </section>
  );
}
