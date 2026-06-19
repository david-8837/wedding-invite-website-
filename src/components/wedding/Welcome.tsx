import { motion } from "motion/react";

export function Welcome() {
  return (
    <section className="relative bg-burgundy text-ivory">
      <div className="mx-auto max-w-2xl px-6 py-24 text-center sm:py-32">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2 }}
          className="text-5xl sm:text-6xl"
          style={{ fontFamily: "Great Vibes, cursive" }}
        >
          Dear Friends and Family,
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.4, delay: 0.4 }}
          className="mt-10 space-y-6 text-lg leading-relaxed text-ivory/90 sm:text-xl"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          <p>
            With hearts full of love and gratitude, we invite you to celebrate
            the beginning of our forever.
          </p>
          <p>
            Your presence will make our special day even more meaningful — and
            we would be honored to have you with us as we begin our life
            together.
          </p>
        </motion.div>
      </div>
      <div className="torn-bottom h-10 w-full bg-cream" />
    </section>
  );
}
