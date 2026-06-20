import couple from "@/assets/wedding/couple-stairs.png";
import { wedding } from "@/config/wedding";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-burgundy text-ivory pb-0">
      <div className="relative flex flex-col items-center justify-center pt-16 pb-12">
        <p
          className="text-4xl text-ivory sm:text-5xl"
          style={{ fontFamily: "Great Vibes, cursive" }}
        >
          Hope to see you there!
        </p>
        <p
          className="mt-4 text-3xl text-ivory/90 sm:text-4xl"
          style={{ fontFamily: "Great Vibes, cursive" }}
        >
          {wedding.groom} <span className="text-gold">&</span> {wedding.bride}
        </p>
      </div>
      
      <div className="relative h-[80vh] w-full mt-4">
        <img src={couple} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-burgundy" />
      </div>
    </footer>
  );
}
