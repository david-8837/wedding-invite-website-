import { motion } from "motion/react";
import floral from "@/assets/wedding/floral-border.png";

export function OurFamilies() {
  return (
    <section className="relative bg-cream text-ink">
      <div className="mx-auto max-w-3xl px-6 pt-10 pb-8 sm:pt-16 sm:pb-12">
        <div className="text-center mb-8">
          <h2 className="text-4xl sm:text-5xl text-balance text-burgundy" style={{ fontFamily: "Great Vibes, cursive" }}>
            Our Families
          </h2>
          <div className="gold-divider mx-auto mt-3 w-24" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 relative z-10">
          {/* Subtle Background Accent */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex justify-center items-center">
            <img src={floral} alt="" className="w-80 h-80 object-contain rotate-90" />
          </div>

          {/* Groom's Side */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center p-6 border border-gold/20 rounded-sm bg-ivory/40 backdrop-blur-sm shadow-sm relative z-10"
          >
            <h3 className="text-xs tracking-[0.3em] uppercase text-gold mb-2" style={{ fontFamily: "Playfair Display, serif" }}>
              Groom
            </h3>
            <p className="text-3xl text-burgundy mb-2" style={{ fontFamily: "Great Vibes, cursive" }}>
              David
            </p>
            <div className="text-base text-ink/80 leading-snug" style={{ fontFamily: "Cormorant Garamond, serif" }}>
              <p className="italic text-ink/60 mb-1">Son of</p>
              <p className="font-medium tracking-wide">Mr. Groom's Father's Name</p>
              <p className="text-gold font-light italic">&amp;</p>
              <p className="font-medium tracking-wide">Mrs. Groom's Mother's Name</p>
            </div>
          </motion.div>

          {/* Bride's Side */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col items-center text-center p-6 border border-gold/20 rounded-sm bg-ivory/40 backdrop-blur-sm shadow-sm relative z-10"
          >
            <h3 className="text-xs tracking-[0.3em] uppercase text-gold mb-2" style={{ fontFamily: "Playfair Display, serif" }}>
              Bride
            </h3>
            <p className="text-3xl text-burgundy mb-2" style={{ fontFamily: "Great Vibes, cursive" }}>
              Neha
            </p>
            <div className="text-base text-ink/80 leading-snug" style={{ fontFamily: "Cormorant Garamond, serif" }}>
              <p className="italic text-ink/60 mb-1">Daughter of</p>
              <p className="font-medium tracking-wide">Mr. Bride's Father's Name</p>
              <p className="text-gold font-light italic">&amp;</p>
              <p className="font-medium tracking-wide">Mrs. Bride's Mother's Name</p>
            </div>
          </motion.div>

        </div>
      </div>
      {/* Transition into Location (Burgundy) */}
      <div className="torn-top -mt-2 h-10 w-full bg-burgundy" />
    </section>
  );
}
