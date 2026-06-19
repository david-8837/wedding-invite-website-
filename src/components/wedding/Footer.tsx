import couple from "@/assets/wedding/couple-portrait.jpg";
import { wedding } from "@/config/wedding";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-burgundy text-ivory">
      <div className="relative h-[70vh] w-full">
        <img src={couple} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy/40 via-transparent to-burgundy" />
        <div className="absolute inset-x-0 bottom-8 text-center">
          <p
            className="text-3xl text-ivory sm:text-5xl"
            style={{ fontFamily: "Great Vibes, cursive", textShadow: "0 4px 24px rgba(0,0,0,0.5)" }}
          >
            We can't wait to celebrate with you
          </p>
          <p
            className="mt-4 text-2xl text-ivory"
            style={{ fontFamily: "Cormorant Garamond, serif", letterSpacing: "0.1em" }}
          >
            {wedding.groom} <span className="text-gold">&</span> {wedding.bride}
          </p>
        </div>
      </div>
      <div className="px-6 py-12 text-center">
        <p className="text-base text-ivory/80" style={{ fontFamily: "Cormorant Garamond, serif" }}>
          Thank you for being part of our journey ❤
        </p>
        <p className="mt-3 text-xs tracking-[0.3em] uppercase text-ivory/50" style={{ fontFamily: "Playfair Display, serif" }}>
          {wedding.longDate} · {wedding.venue.name}
        </p>
      </div>
    </footer>
  );
}
