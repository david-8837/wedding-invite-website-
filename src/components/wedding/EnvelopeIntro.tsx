import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import waxSeal from "@/assets/wedding/wax-seal.png";
import paperTexture from "@/assets/wedding/paper-texture.jpg";

export function EnvelopeIntro({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpen, 2200);
  };

  return (
    <AnimatePresence>
      {!open && (
        <motion.div
          key="envelope"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] overflow-hidden bg-[#f1eadb]"
        >
          {/* Full-bleed envelope paper */}
          <motion.div
            className="absolute inset-0"
            animate={opening ? { scale: 1.08, opacity: 0.95 } : { scale: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            style={{
              backgroundImage: `url(${paperTexture})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Vignette */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, transparent 35%, rgba(80,40,20,0.18) 100%)",
              }}
            />

            {/* Diagonal flap creases from corners — drawn with SVG for crisp lines */}
            <svg
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
            >
              <defs>
                <linearGradient id="crease" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="rgba(120,90,60,0)" />
                  <stop offset="0.5" stopColor="rgba(120,90,60,0.35)" />
                  <stop offset="1" stopColor="rgba(120,90,60,0)" />
                </linearGradient>
              </defs>
              {/* Left flap edge: top-left → center */}
              <line x1="0" y1="0" x2="50" y2="50" stroke="url(#crease)" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
              {/* Right flap edge: top-right → center */}
              <line x1="100" y1="0" x2="50" y2="50" stroke="url(#crease)" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
              {/* Bottom-left → center */}
              <line x1="0" y1="100" x2="50" y2="50" stroke="url(#crease)" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
              {/* Bottom-right → center */}
              <line x1="100" y1="100" x2="50" y2="50" stroke="url(#crease)" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
            </svg>

            {/* Subtle soft shadows along flap edges for depth */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, transparent 49.6%, rgba(120,80,40,0.08) 50%, transparent 50.4%), linear-gradient(225deg, transparent 49.6%, rgba(120,80,40,0.08) 50%, transparent 50.4%)",
              }}
            />
          </motion.div>

          {/* TOP FLAP — covers upper triangle, animates open */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 origin-top z-20"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              backgroundImage: `url(${paperTexture})`,
              backgroundSize: "cover",
              backgroundPosition: "center top",
              filter: "brightness(0.97)",
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
              boxShadow: "0 4px 16px -4px rgba(60,30,10,0.25)",
            }}
            animate={
              opening
                ? { rotateX: -180, y: -20 }
                : { rotateX: 0, y: 0 }
            }
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          >
            {/* Inner shading on flap underside hint */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(80,40,15,0.12) 100%)",
              }}
            />
          </motion.div>

          {/* Wax seal — sits at the meeting point of the flaps */}
          <motion.button
            onClick={handleOpen}
            aria-label="Open invitation"
            className="absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0, opacity: 0 }}
            animate={
              opening
                ? { scale: 0.5, opacity: 0, rotate: -25, y: 30 }
                : { scale: 1, opacity: 1, rotate: 0, y: [0, -3, 0] }
            }
            transition={
              opening
                ? { duration: 0.7, ease: [0.65, 0, 0.35, 1] }
                : {
                    scale: { duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 1.2, delay: 0.4 },
                    y: { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1.6 },
                  }
            }
            whileHover={!opening ? { scale: 1.06 } : undefined}
            whileTap={!opening ? { scale: 0.96 } : undefined}
          >
            {/* soft golden halo behind seal */}
            <span
              className="absolute left-1/2 top-1/2 -z-10 h-[180%] w-[180%] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(212,175,55,0.35) 0%, rgba(212,175,55,0) 60%)",
                filter: "blur(8px)",
              }}
            />
            <img
              src={waxSeal}
              alt=""
              draggable={false}
              className="h-36 w-36 select-none sm:h-44 sm:w-44"
              style={{
                filter:
                  "drop-shadow(0 14px 22px rgba(80,30,10,0.45)) drop-shadow(0 2px 4px rgba(0,0,0,0.25))",
              }}
            />
          </motion.button>

          {/* "Click to open" text under the seal */}
          <motion.div
            className="absolute left-1/2 top-1/2 z-30 mt-28 -translate-x-1/2 text-center sm:mt-32"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: opening ? 0 : 1, y: opening ? 8 : 0 }}
            transition={{ delay: opening ? 0 : 1.4, duration: 0.8 }}
          >
            <div
              className="text-2xl tracking-wide text-[#730021] sm:text-3xl"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
            >
              Click to open
            </div>
            <motion.div
              className="mx-auto mt-3 h-px w-16 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: opening ? 0 : 1 }}
              transition={{ delay: 1.8, duration: 0.8 }}
            />
          </motion.div>

          {/* Letter peeking out as flap opens */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0, y: 0, scale: 0.9 }}
            animate={
              opening
                ? { opacity: 1, y: -80, scale: 1 }
                : { opacity: 0, y: 0, scale: 0.9 }
            }
            transition={{ delay: opening ? 0.6 : 0, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="h-[260px] w-[300px] rounded-sm sm:h-[320px] sm:w-[380px]"
              style={{
                background:
                  "linear-gradient(180deg, #fffdf8 0%, #f8f1e0 100%)",
                boxShadow:
                  "0 30px 60px -20px rgba(80,30,10,0.5), 0 0 0 1px rgba(212,175,55,0.4) inset",
              }}
            >
              <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                <div
                  className="text-[10px] uppercase tracking-[0.45em] text-[#7a1028]"
                  style={{ fontFamily: "Cinzel, serif" }}
                >
                  You are invited
                </div>
                <div className="mt-3 h-px w-12 bg-[#D4AF37]" />
                <div
                  className="mt-3 text-4xl text-[#730021] sm:text-5xl"
                  style={{ fontFamily: "'Great Vibes', cursive" }}
                >
                  Paula & Viktor
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
