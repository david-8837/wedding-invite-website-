import { motion } from "motion/react";
import { MapPin, Calendar, Clock } from "lucide-react";
import { wedding } from "@/config/wedding";

export function Location() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    wedding.venue.mapQuery
  )}`;

  return (
    <section className="relative bg-burgundy text-ivory">
      <div className="mx-auto max-w-4xl px-6 pt-10 pb-12 text-center sm:pt-16 sm:pb-16">
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl text-balance text-ivory" style={{ fontFamily: "Great Vibes, cursive" }}>
            Location
          </h2>
          <div className="gold-divider mx-auto mt-3 w-16" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6"
        >
          <p className="text-5xl sm:text-6xl text-gold font-medium tracking-wide mb-3" style={{ fontFamily: "Cormorant Garamond, serif" }}>
            {wedding.venue.name}
          </p>
          <p className="text-sm tracking-widest text-ivory/80 uppercase mb-6" style={{ fontFamily: "Playfair Display, serif" }}>
            {wedding.venue.address}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-8 text-lg italic text-ivory/90" style={{ fontFamily: "Cormorant Garamond, serif" }}>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gold" />
              <span>{wedding.longDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-gold" />
              <span>10:00 AM Onwards</span>
            </div>
          </div>
        </motion.div>



        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex flex-col items-center"
        >
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-gold bg-transparent px-8 py-3 text-xs tracking-[0.3em] uppercase text-gold transition hover:bg-gold hover:text-burgundy"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            <MapPin className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
            View on Google Maps
          </a>

          <p className="mt-8 text-lg italic text-ivory/80 text-balance" style={{ fontFamily: "Cormorant Garamond, serif" }}>
            "We look forward to celebrating this special day with you."
          </p>
        </motion.div>

      </div>

      {/* Transition into Countdown (Cream) */}
      <div className="torn-top -mt-2 h-10 w-full bg-cream" />
    </section>
  );
}
