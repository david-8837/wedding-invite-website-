import { motion } from "motion/react";
import floral from "@/assets/wedding/floral-border.png";

export function Welcome() {
  return (
    <section className="relative bg-burgundy text-ivory mt-4">
      <div className="absolute top-0 left-0 right-0 z-20 -translate-y-[40%] pointer-events-none">
        <img
          src={floral}
          alt=""
          className="w-[120%] -ml-[10%] max-w-none h-auto select-none sm:w-full sm:ml-0"
          loading="lazy"
        />
      </div>
      <div className="relative z-30 mx-auto max-w-2xl px-6 pb-16 pt-12 text-center sm:pb-24 sm:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-4xl sm:text-5xl text-balance"
          style={{ fontFamily: "'Great Vibes', cursive" }}
        >
          Dear Friends and Family,
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="mx-auto mt-8 max-w-lg space-y-6 text-xl leading-[1.5] text-balance text-ivory/95 sm:text-2xl"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          <p>
            As we get ready to say "I do," we feel grateful for the wonderful people in our lives.
          </p>
          <p>
            Your support means the world to us, and we would be honored to have you with us as we begin our life together.
          </p>
        </motion.div>
      </div>
      <div className="torn-top -mt-2 h-10 w-full bg-cream" />
    </section>
  );
}
