import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import waxSeal from "@/assets/wedding/wax-seal.png";
import { wedding } from "@/config/wedding";

export function EnvelopeIntro({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    // Let the opening animation play before revealing the site
    window.setTimeout(onOpen, 1600);
  };

  return (
    <AnimatePresence>
      {!open && (
        <motion.div
          key="envelope"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at center, #1a0410 0%, #0d0208 70%, #000 100%)",
          }}
        >
          {/* Soft golden ambient glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(212,175,55,0.18) 0%, transparent 55%)",
            }}
          />

          {/* Floating gold particles */}
          <div className="pointer-events-none absolute inset-0">
            {Array.from({ length: 18 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute h-1 w-1 rounded-full"
                style={{
                  left: `${(i * 53) % 100}%`,
                  top: `${(i * 37) % 100}%`,
                  background: "rgba(212,175,55,0.9)",
                  boxShadow: "0 0 8px rgba(212,175,55,0.8)",
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.2, 1, 0.2],
                }}
                transition={{
                  duration: 5 + (i % 5),
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* Envelope */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
            style={{ perspective: 1400 }}
          >
            <div
              className="relative h-[320px] w-[520px] max-w-[92vw] sm:h-[380px] sm:w-[600px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Envelope body */}
              <div
                className="absolute inset-0 rounded-sm"
                style={{
                  background:
                    "linear-gradient(160deg, #f8f1e0 0%, #f1e7cf 50%, #e6d7b0 100%)",
                  boxShadow:
                    "0 30px 80px -10px rgba(0,0,0,0.7), 0 0 0 1px rgba(212,175,55,0.35) inset, 0 0 60px rgba(212,175,55,0.15)",
                }}
              >
                {/* Inner gold border */}
                <div
                  className="absolute inset-3 rounded-sm border border-[#b8941f]/40"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(212,175,55,0.25)" }}
                />

                {/* Monogram & names — visible after flap opens */}
                <motion.div
                  className="absolute inset-0 flex flex-col items-center justify-center px-10 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: opening ? 1 : 0 }}
                  transition={{ delay: opening ? 0.7 : 0, duration: 0.6 }}
                >
                  <div
                    className="text-xs uppercase tracking-[0.4em] text-[#7a1028]"
                    style={{ fontFamily: "Cinzel, serif" }}
                  >
                    Together with their families
                  </div>
                  <div
                    className="mt-3 text-5xl text-[#730021] sm:text-6xl"
                    style={{ fontFamily: "Great Vibes, cursive" }}
                  >
                    {wedding.bride} <span className="text-[#D4AF37]">&</span> {wedding.groom}
                  </div>
                  <div
                    className="mt-3 text-sm tracking-[0.3em] text-[#7a1028] sm:text-base"
                    style={{ fontFamily: "Cinzel, serif" }}
                  >
                    {wedding.dateLabel}
                  </div>
                </motion.div>
              </div>

              {/* Side triangular flaps (decorative) */}
              <div
                className="absolute inset-y-0 left-0 w-1/2"
                style={{
                  clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                  background:
                    "linear-gradient(135deg, #efe3c2 0%, #d9c391 100%)",
                  boxShadow: "inset -1px 0 0 rgba(0,0,0,0.06)",
                }}
              />
              <div
                className="absolute inset-y-0 right-0 w-1/2"
                style={{
                  clipPath: "polygon(100% 0, 0 50%, 100% 100%)",
                  background:
                    "linear-gradient(225deg, #efe3c2 0%, #d9c391 100%)",
                  boxShadow: "inset 1px 0 0 rgba(0,0,0,0.06)",
                }}
              />
              <div
                className="absolute inset-x-0 bottom-0 h-1/2"
                style={{
                  clipPath: "polygon(0 100%, 50% 0, 100% 100%)",
                  background:
                    "linear-gradient(0deg, #e9dab3 0%, #f3e8c8 100%)",
                }}
              />

              {/* Top flap — animates open */}
              <motion.div
                className="absolute inset-x-0 top-0 h-1/2 origin-top"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  background:
                    "linear-gradient(180deg, #f5ead0 0%, #e3cf9b 100%)",
                  boxShadow: "0 6px 14px -6px rgba(0,0,0,0.4)",
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
                animate={{ rotateX: opening ? -178 : 0 }}
                transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
              />

              {/* Wax seal */}
              <motion.button
                onClick={handleOpen}
                aria-label="Open invitation"
                className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
                animate={
                  opening
                    ? { scale: 0, opacity: 0, rotate: 180 }
                    : { scale: 1, opacity: 1, rotate: 0, y: [0, -4, 0] }
                }
                transition={
                  opening
                    ? { duration: 0.6, ease: "easeIn" }
                    : { y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" } }
                }
                whileHover={!opening ? { scale: 1.08 } : undefined}
                whileTap={!opening ? { scale: 0.95 } : undefined}
              >
                <img
                  src={waxSeal}
                  alt=""
                  className="h-28 w-28 select-none sm:h-36 sm:w-36"
                  style={{
                    filter:
                      "drop-shadow(0 10px 20px rgba(80,10,20,0.55)) drop-shadow(0 0 20px rgba(212,175,55,0.3))",
                  }}
                  draggable={false}
                />
              </motion.button>
            </div>
          </motion.div>

          {/* Prompt */}
          <motion.div
            className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: opening ? 0 : 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <div
              className="text-xs uppercase tracking-[0.5em] text-[#D4AF37]"
              style={{ fontFamily: "Cinzel, serif" }}
            >
              You are cordially invited
            </div>
            <div className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
            <div
              className="mt-3 text-base italic text-[#f3e8c8]/80 sm:text-lg"
              style={{ fontFamily: "Cormorant Garamond, serif" }}
            >
              Tap the seal to open
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
