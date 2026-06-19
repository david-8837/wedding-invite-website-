import { motion, AnimatePresence } from "motion/react";
import waxSeal from "@/assets/wedding/wax-seal.png";

export function EnvelopeIntro({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  return (
    <AnimatePresence>
      {!open && (
        <motion.div
          key="envelope"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center"
          style={{
            background:
              "radial-gradient(ellipse at center, #fdfbf5 0%, #f3eee4 60%, #e6dfd0 100%)",
          }}
        >
          {/* Envelope diagonal flaps */}
          <div className="pointer-events-none absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, transparent 49.6%, rgba(0,0,0,0.06) 50%, transparent 50.4%), linear-gradient(225deg, transparent 49.6%, rgba(0,0,0,0.06) 50%, transparent 50.4%)",
              }}
            />
          </div>

          <button
            onClick={onOpen}
            className="group relative flex flex-col items-center gap-7 px-6"
            aria-label="Open invitation"
          >
            <motion.img
              src={waxSeal}
              alt=""
              width={1024}
              height={1024}
              className="h-44 w-44 select-none drop-shadow-[0_12px_24px_rgba(80,40,0,0.35)] sm:h-56 sm:w-56"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              draggable={false}
            />
            <span
              className="text-2xl tracking-wide text-burgundy sm:text-3xl"
              style={{ fontFamily: "Cormorant Garamond, serif" }}
            >
              Click to open
            </span>
            <span className="absolute inset-x-0 -bottom-2 mx-auto h-px w-24 bg-burgundy/40 transition-all group-hover:w-40" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
