import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import waxSeal from "@/assets/wedding/wax-seal.png";
import paperTexture from "@/assets/wedding/paper-texture.jpg";

export function EnvelopeIntro({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpen, 1600);
  };

  const flapBase = {
    position: "absolute" as const,
    inset: 0,
    backgroundImage: `url(${paperTexture})`,
    backgroundSize: "100vw 100vh",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  const flapTransition = { duration: 1.5, ease: [0.7, 0, 0.3, 1] as const };

  return (
    <AnimatePresence>
      {!open && (
        <motion.div
          key="envelope"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[60] overflow-hidden bg-transparent"
        >
          {/* TOP flap — upper triangle */}
          <motion.div
            className="absolute inset-0 z-20"
            style={{
              ...flapBase,
              clipPath: "polygon(0 0, 100% 0, 50% 50%)",
              filter: "brightness(0.97)",
              boxShadow: "0 4px 16px -4px rgba(60,30,10,0.25)",
            }}
            animate={opening ? { y: "-110vh", opacity: 0 } : { y: 0, opacity: 1 }}
            transition={flapTransition}
          />

          {/* BOTTOM flap — lower triangle */}
          <motion.div
            className="absolute inset-0 z-20"
            style={{
              ...flapBase,
              clipPath: "polygon(0 100%, 100% 100%, 50% 50%)",
              filter: "brightness(0.93)",
            }}
            animate={opening ? { y: "110vh", opacity: 0 } : { y: 0, opacity: 1 }}
            transition={flapTransition}
          />

          {/* LEFT flap */}
          <motion.div
            className="absolute inset-0 z-20"
            style={{
              ...flapBase,
              clipPath: "polygon(0 0, 0 100%, 50% 50%)",
              filter: "brightness(0.95)",
            }}
            animate={opening ? { x: "-110vw", opacity: 0 } : { x: 0, opacity: 1 }}
            transition={flapTransition}
          />

          {/* RIGHT flap */}
          <motion.div
            className="absolute inset-0 z-20"
            style={{
              ...flapBase,
              clipPath: "polygon(100% 0, 100% 100%, 50% 50%)",
              filter: "brightness(0.95)",
            }}
            animate={opening ? { x: "110vw", opacity: 0 } : { x: 0, opacity: 1 }}
            transition={flapTransition}
          />

          {/* Crease overlay — fades with the flaps */}
          <motion.svg
            className="absolute inset-0 z-20 h-full w-full pointer-events-none"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 0.6 }}
          >
            <defs>
              <linearGradient id="crease" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="rgba(120,90,60,0)" />
                <stop offset="0.5" stopColor="rgba(120,90,60,0.4)" />
                <stop offset="1" stopColor="rgba(120,90,60,0)" />
              </linearGradient>
            </defs>
            <line x1="0" y1="0" x2="50" y2="50" stroke="url(#crease)" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
            <line x1="100" y1="0" x2="50" y2="50" stroke="url(#crease)" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
            <line x1="0" y1="100" x2="50" y2="50" stroke="url(#crease)" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
            <line x1="100" y1="100" x2="50" y2="50" stroke="url(#crease)" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
          </motion.svg>

          {/* Wax seal */}
          <motion.button
            onClick={handleOpen}
            aria-label="Open invitation"
            className="absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0, opacity: 0 }}
            animate={
              opening
                ? { scale: 1.4, opacity: 0 }
                : { scale: 1, opacity: 1, y: [0, -3, 0] }
            }
            transition={
              opening
                ? { duration: 0.6, ease: [0.65, 0, 0.35, 1] }
                : {
                    scale: { duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 1, delay: 0.3 },
                    y: { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1.4 },
                  }
            }
            whileHover={!opening ? { scale: 1.06 } : undefined}
            whileTap={!opening ? { scale: 0.96 } : undefined}
          >
            <span
              className="absolute left-1/2 top-1/2 -z-10 h-[180%] w-[180%] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(212,175,55,0.35) 0%, rgba(212,175,55,0) 60%)",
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

          {/* "Click to open" */}
          <motion.div
            className="absolute left-1/2 top-1/2 z-30 mt-28 -translate-x-1/2 text-center sm:mt-32"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: opening ? 0 : 1, y: opening ? 8 : 0 }}
            transition={{ delay: opening ? 0 : 1.2, duration: 0.6 }}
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
              transition={{ delay: 1.6, duration: 0.8 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
