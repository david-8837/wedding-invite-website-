import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import g1 from "@/assets/wedding/gallery-1.jpg";
import g2 from "@/assets/wedding/gallery-2.jpg";
import g3 from "@/assets/wedding/gallery-3.jpg";
import g4 from "@/assets/wedding/gallery-4.jpg";
import couple from "@/assets/wedding/couple-portrait.jpg";

const images = [g1, g2, g3, g4, couple];

export function Gallery() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="relative bg-cream text-ink">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
        <h2 className="text-center text-5xl text-ink sm:text-6xl" style={{ fontFamily: "Great Vibes, cursive" }}>
          Moments Together
        </h2>
        <div className="gold-divider mx-auto mt-6 w-32" />

        <div className="mt-12 columns-2 gap-4 sm:columns-3 [&>*]:mb-4">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setOpen(src)}
              className="group block w-full overflow-hidden rounded-sm border border-gold/20 bg-burgundy/10"
            >
              <img
                src={src}
                alt={`Gallery image ${i + 1}`}
                loading="lazy"
                className="h-auto w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[70] grid place-items-center bg-burgundy/90 p-4 backdrop-blur"
          >
            <button
              onClick={() => setOpen(null)}
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={open}
              alt=""
              className="max-h-[85vh] max-w-full rounded-sm border-4 border-gold/40 object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
