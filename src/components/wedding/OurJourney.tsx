import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

// Curated high-quality romantic/wedding placeholder images
const photos = [
  { id: "1", url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop" },
  { id: "2", url: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop" },
  { id: "3", url: "https://images.unsplash.com/photo-1465495972077-dfdf7c1e57c6?q=80&w=800&auto=format&fit=crop" },
  { id: "4", url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800&auto=format&fit=crop" },
  { id: "5", url: "https://images.unsplash.com/photo-1482361046637-0223558bacb9?q=80&w=800&auto=format&fit=crop" },
  { id: "6", url: "https://images.unsplash.com/photo-1537637292694-df7d0a2736b4?q=80&w=800&auto=format&fit=crop" },
  { id: "7", url: "https://images.unsplash.com/photo-1522673607200-164d1f6ce4e5?q=80&w=800&auto=format&fit=crop" },
  { id: "8", url: "https://images.unsplash.com/photo-1510006275298-5c02dc21453b?q=80&w=800&auto=format&fit=crop" },
];

export function OurJourney() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section className="relative bg-cream text-ink">
      <div className="mx-auto max-w-5xl px-6 pb-20 pt-16 sm:pb-32 sm:pt-24">
        <div className="text-center">
          <h2 className="text-5xl sm:text-6xl text-balance text-burgundy" style={{ fontFamily: "Great Vibes, cursive" }}>
            Our Journey
          </h2>
          <div className="gold-divider mx-auto mt-4 w-32" />
        </div>

        {/* Masonry Grid */}
        <div className="mt-12 sm:mt-16 columns-2 gap-4 sm:columns-3 lg:columns-4 space-y-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              layoutId={`photo-container-${photo.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative break-inside-avoid overflow-hidden rounded-sm cursor-zoom-in group shadow-md"
              onClick={() => setSelectedId(photo.id)}
            >
              <div className="absolute inset-0 bg-burgundy/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10 pointer-events-none" />
              <motion.img
                layoutId={`photo-${photo.id}`}
                src={photo.url}
                alt="Our Journey"
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full Screen Lightbox */}
      <AnimatePresence>
        {selectedId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/95 backdrop-blur-sm p-4 sm:p-12 cursor-zoom-out"
            onClick={() => setSelectedId(null)}
          >
            <button
              onClick={() => setSelectedId(null)}
              className="absolute top-6 right-6 z-[210] p-2 text-ivory/70 hover:text-ivory transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            
            <motion.div
              layoutId={`photo-container-${selectedId}`}
              className="relative w-full max-w-5xl max-h-[90vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
            >
              <motion.img
                layoutId={`photo-${selectedId}`}
                src={photos.find((p) => p.id === selectedId)?.url}
                alt="Enlarged view"
                className="w-full h-full max-h-[90vh] object-contain rounded-sm shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Transition into DressCode (Burgundy) */}
      <div className="torn-top -mt-2 h-10 w-full bg-burgundy" />
    </section>
  );
}
