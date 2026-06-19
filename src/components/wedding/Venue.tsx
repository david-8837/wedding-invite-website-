import { wedding } from "@/config/wedding";
import sketch from "@/assets/wedding/venue-sketch.png";
import { MapPin, Navigation } from "lucide-react";

export function Venue() {
  const q = encodeURIComponent(wedding.venue.mapQuery);
  return (
    <section className="relative bg-cream text-ink">
      <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
        <h2 className="text-5xl text-ink sm:text-6xl" style={{ fontFamily: "Great Vibes, cursive" }}>
          Location
        </h2>
        <div className="gold-divider mx-auto mt-6 w-32" />

        <p
          className="mt-10 text-3xl font-light text-ink sm:text-4xl"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          {wedding.venue.name}
        </p>
        <p className="mt-3 text-lg text-ink/75" style={{ fontFamily: "Cormorant Garamond, serif" }}>
          {wedding.venue.address}
        </p>

        <div className="mt-10 overflow-hidden rounded-sm border border-gold/30 shadow-[0_20px_60px_-30px_rgba(115,0,33,0.4)]">
          <iframe
            title="Wedding venue map"
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            className="aspect-[4/3] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-burgundy px-7 py-3 text-sm tracking-[0.25em] uppercase text-ivory transition hover:scale-105 hover:bg-wine"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          <Navigation className="h-4 w-4" />
          Get Directions
        </a>

        <img
          src={sketch}
          alt=""
          className="mx-auto mt-12 w-full max-w-2xl opacity-80"
          loading="lazy"
        />
      </div>
      <div className="torn-top -mt-2 h-10 w-full bg-burgundy" />
    </section>
  );
}
