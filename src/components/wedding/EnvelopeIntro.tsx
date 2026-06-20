import { motion, AnimatePresence } from "motion/react";
import { useState, useCallback, useRef, useEffect } from "react";
import waxSeal from "@/assets/wedding/wax-seal.png";
import paperTexture from "@/assets/wedding/paper-texture.jpg";

const SPARKLE_COUNT = 16;

function createSparkles() {
  return Array.from({ length: SPARKLE_COUNT }, (_, i) => {
    const angle = (i / SPARKLE_COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
    const distance = 60 + Math.random() * 80;
    return {
      id: i,
      sx: Math.cos(angle) * distance,
      sy: Math.sin(angle) * distance,
      delay: Math.random() * 0.15,
      size: 4 + Math.random() * 5,
    };
  });
}

export function EnvelopeIntro({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const [opening, setOpening] = useState(false);
  const [sparkles, setSparkles] = useState<ReturnType<typeof createSparkles>>([]);
  const [showRings, setShowRings] = useState(false);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleOpen = useCallback(() => {
    if (opening || loading) return;
    setOpening(true);
    setSparkles(createSparkles());
    setShowRings(true);
    window.setTimeout(onOpen, 2200);
  }, [opening, loading, onOpen]);

  const flapBase = {
    position: "absolute" as const,
    inset: 0,
    backgroundImage: `url(${paperTexture})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  // Staggered transitions for dramatic effect
  const topFlap = { duration: 1.6, ease: [0.7, 0, 0.3, 1] as const, delay: 0.15 };
  const sideFlap = { duration: 1.5, ease: [0.7, 0, 0.3, 1] as const, delay: 0.3 };
  const bottomFlap = { duration: 1.4, ease: [0.65, 0, 0.35, 1] as const, delay: 0.45 };

  const isTouchDevice = typeof window !== "undefined" && "ontouchstart" in window;

  return (
    <AnimatePresence>
      {!open && (
        <motion.div
          ref={containerRef}
          key="envelope"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[60] overflow-hidden bg-transparent"
        >
          {/* Loading Screen */}
          <AnimatePresence>
            {loading && (
              <motion.div
                key="loader"
                className="absolute inset-0 z-[100] flex flex-col items-center justify-center"
                style={{
                  background: "radial-gradient(circle at center, #800020 0%, #4a0011 100%)",
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative mb-8 flex h-28 w-28 items-center justify-center">
                  {/* Subtle pulsing glow */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-[#D4AF37] opacity-0 blur-xl"
                    animate={{ opacity: [0.15, 0.35, 0.15] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                  
                  {/* Outer spinning ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-[1px] border-transparent border-t-[#D4AF37] border-r-[#D4AF37] opacity-80"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Inner spinning ring */}
                  <motion.div
                    className="absolute inset-2 rounded-full border-[1px] border-transparent border-b-[#D4AF37] border-l-[#D4AF37] opacity-50"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Initials */}
                  <motion.span 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-4xl text-[#FFFDF8]" 
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}
                  >
                    D<span className="text-[#D4AF37] mx-1 text-2xl relative z-10">&amp;</span>N
                  </motion.span>
                </div>

                {/* Names */}
                <motion.div
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.2, delay: 0.6 }}
                  className="text-2xl tracking-[0.25em] text-[#FFFDF8]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  David <span className="text-[#D4AF37] mx-2 text-xl font-light">&amp;</span> Neha
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle vignette overlay */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-[50]"
            style={{
              background: "radial-gradient(ellipse at center, transparent 50%, rgba(40,15,5,0.1) 100%)",
            }}
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 1 }}
          />

          <svg width="0" height="0" className="absolute pointer-events-none">
            <defs>
              <clipPath id="top-flap" clipPathUnits="objectBoundingBox">
                <path d="M 0,0 L 1,0 L 1,0.35 L 0.65,0.455 Q 0.5,0.5 0.35,0.455 L 0,0.35 Z" />
              </clipPath>
              <clipPath id="bottom-flap" clipPathUnits="objectBoundingBox">
                <path d="M 0,1 L 1,1 L 1,0.65 L 0.65,0.545 Q 0.5,0.5 0.35,0.545 L 0,0.65 Z" />
              </clipPath>
              <clipPath id="left-flap" clipPathUnits="objectBoundingBox">
                <path d="M 0,0.35 L 0.35,0.455 Q 0.5,0.5 0.35,0.545 L 0,0.65 Z" />
              </clipPath>
              <clipPath id="right-flap" clipPathUnits="objectBoundingBox">
                <path d="M 1,0.35 L 0.65,0.455 Q 0.5,0.5 0.65,0.545 L 1,0.65 Z" />
              </clipPath>
            </defs>
          </svg>

          {/* Blurred glass layer (revealed behind the paper, then fades out to show Hero) */}
          <motion.div
            className="absolute inset-0 z-[5]"
            style={{
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              backgroundColor: "rgba(255, 255, 255, 0.15)",
            }}
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}
          />

          {/* Base paper layer to prevent subpixel gaps (fades out instantly on open) */}
          <motion.div 
            className="absolute inset-0 z-10" 
            style={flapBase} 
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          />

          {/* BOTTOM flap */}
          <motion.div
            className="absolute inset-0 z-15"
            animate={opening ? { y: "110vh", opacity: 0 } : { y: 0, opacity: 1 }}
            transition={bottomFlap}
          >
            <div
              className="absolute inset-0"
              style={{
                ...flapBase,
                clipPath: "url(#bottom-flap)",
                filter: "brightness(0.98)",
              }}
            />
          </motion.div>

          {/* LEFT flap */}
          <motion.div
            className="absolute inset-0 z-20"
            style={{ filter: "drop-shadow(4px 4px 16px rgba(60,30,10,0.12))" }}
            animate={opening ? { x: "-110vw", opacity: 0 } : { x: 0, opacity: 1 }}
            transition={sideFlap}
          >
            <div
              className="absolute inset-0"
              style={{
                ...flapBase,
                clipPath: "url(#left-flap)",
                filter: "brightness(1.02)",
              }}
            />
          </motion.div>

          {/* RIGHT flap */}
          <motion.div
            className="absolute inset-0 z-20"
            style={{ filter: "drop-shadow(-4px 4px 16px rgba(60,30,10,0.12))" }}
            animate={opening ? { x: "110vw", opacity: 0 } : { x: 0, opacity: 1 }}
            transition={sideFlap}
          >
            <div
              className="absolute inset-0"
              style={{
                ...flapBase,
                clipPath: "url(#right-flap)",
                filter: "brightness(1.02)",
              }}
            />
          </motion.div>

          {/* TOP flap */}
          <motion.div
            className="absolute inset-0 z-30"
            style={{ filter: "drop-shadow(0px 6px 20px rgba(60,30,10,0.18))" }}
            animate={opening ? { y: "-110vh", opacity: 0 } : { y: 0, opacity: 1 }}
            transition={topFlap}
          >
            <div
              className="absolute inset-0"
              style={{
                ...flapBase,
                clipPath: "url(#top-flap)",
                filter: "brightness(1.05)",
              }}
            />
          </motion.div>

          {/* Pulsing golden glow behind the seal */}
          <span
            className="absolute left-1/2 top-1/2 z-25 pointer-events-none"
            style={{
              width: 260,
              height: 260,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(212,175,55,0.4) 0%, rgba(212,175,55,0) 70%)",
              filter: "blur(12px)",
              animation: opening ? "none" : "pulse-glow 3s ease-in-out infinite",
              transform: "translate(-50%, -50%)",
              opacity: opening ? 0 : undefined,
              transition: "opacity 0.3s",
            }}
          />

          {/* Expanding golden rings on crack */}
          {showRings && (
            <>
              {[0, 0.15, 0.3].map((delay, i) => (
                <span
                  key={i}
                  className="absolute left-1/2 top-1/2 z-25 pointer-events-none"
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    border: "2px solid rgba(212,175,55,0.6)",
                    animation: `ring-expand 0.9s ease-out ${delay}s forwards`,
                    transform: "translate(-50%, -50%)",
                  }}
                />
              ))}
            </>
          )}

          {/* Sparkle burst on seal click */}
          {sparkles.length > 0 && (
            <div className="absolute left-1/2 top-1/2 z-35 pointer-events-none" style={{ transform: "translate(-50%, -50%)" }}>
              {sparkles.map((s) => (
                <span
                  key={s.id}
                  className="sparkle"
                  style={{
                    width: s.size,
                    height: s.size,
                    animationDelay: `${s.delay}s`,
                    ["--sx" as never]: `${s.sx}px`,
                    ["--sy" as never]: `${s.sy}px`,
                  }}
                />
              ))}
            </div>
          )}

          {/* Wax seal */}
          <motion.button
            onClick={handleOpen}
            aria-label="Open invitation"
            className="absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 1, opacity: 1 }}
            animate={
              opening
                ? { scale: 1.5, opacity: 0, rotate: 8 }
                : { scale: 1, opacity: 1 }
            }
            transition={{
              duration: 0.7,
              ease: [0.65, 0, 0.35, 1],
            }}
            whileHover={!opening ? { scale: 1.05 } : undefined}
            whileTap={!opening ? { scale: 0.95 } : undefined}
          >
            <img
              src={waxSeal}
              alt=""
              draggable={false}
              className="h-64 w-64 object-contain select-none sm:h-80 sm:w-80"
              style={{
                filter:
                  "drop-shadow(0 14px 22px rgba(80,30,10,0.45)) drop-shadow(0 2px 4px rgba(0,0,0,0.25))",
              }}
            />
          </motion.button>

          {/* "Click / Tap to open" */}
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
              {isTouchDevice ? "Tap to open" : "Click to open"}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
