import { wedding } from "@/config/wedding";
import sketch from "@/assets/wedding/venue-sketch.png";

export function Venue() {
  return (
    <section className="relative bg-cream text-ink">
      <div className="mx-auto max-w-3xl px-6 pb-2 pt-8 text-center sm:pb-4 sm:pt-12">
        <h2 className="text-5xl text-ink sm:text-6xl text-balance" style={{ fontFamily: "Great Vibes, cursive" }}>
          Reception
        </h2>
        
        <p
          className="mt-4 text-3xl font-light text-balance text-ink sm:text-4xl"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          {wedding.venue.name}
        </p>
        <p className="mt-1 text-lg text-balance text-ink/75" style={{ fontFamily: "Cormorant Garamond, serif" }}>
          {wedding.venue.address}
        </p>

        <img
          src={sketch}
          alt=""
          className="-mb-8 w-[120%] -ml-[10%] max-w-none opacity-90 mix-blend-multiply sm:-mb-12 sm:ml-auto sm:mx-auto sm:w-full sm:max-w-4xl"
          loading="lazy"
        />
      </div>
      <div className="torn-top -mt-2 h-10 w-full bg-burgundy" />
    </section>
  );
}
