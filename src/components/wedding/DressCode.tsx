import gents from "@/assets/wedding/gentlemen.jpg";
import ladies from "@/assets/wedding/ladies.jpg";

const palette = [
  { name: "Burgundy", color: "#730021" },
  { name: "Wine", color: "#800020" },
  { name: "Champagne", color: "#E6D3A3" },
  { name: "Cream", color: "#F8F4EE" },
  { name: "Black", color: "#171717" },
];

function GoldFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      className="relative rounded-sm p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]"
      style={{
        background:
          "linear-gradient(135deg, #d4af37 0%, #f4e3a1 30%, #b8893a 60%, #f4e3a1 80%, #d4af37 100%)",
      }}
    >
      <div className="absolute inset-1 rounded-sm border border-amber-900/40" />
      <img src={src} alt={alt} className="relative aspect-[3/4] w-full object-cover" loading="lazy" />
    </div>
  );
}

export function DressCode() {
  return (
    <section className="relative bg-burgundy text-ivory">
      <div className="mx-auto max-w-4xl px-6 py-24 text-center sm:py-32">
        <h2 className="text-5xl sm:text-6xl" style={{ fontFamily: "Great Vibes, cursive" }}>
          Dress Code
        </h2>
        <div className="gold-divider mx-auto mt-6 w-32" />

        <p
          className="mx-auto mt-10 max-w-xl text-lg leading-relaxed text-ivory/85 sm:text-xl"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          We kindly invite you to dress in elegant attire that reflects the
          style and spirit of our special day.
        </p>

        <ul className="mt-10 flex flex-wrap justify-center gap-4">
          {palette.map((c) => (
            <li key={c.name} className="flex flex-col items-center gap-2">
              <span
                className="block h-14 w-14 rounded-full ring-2 ring-ivory/80 ring-offset-2 ring-offset-burgundy"
                style={{ background: c.color }}
                title={c.name}
              />
              <span className="text-xs tracking-[0.2em] uppercase text-ivory/70" style={{ fontFamily: "Playfair Display, serif" }}>
                {c.name}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-12 sm:grid-cols-2">
          <div>
            <GoldFrame src={gents} alt="Gentlemen attire example" />
            <h3 className="mt-6 text-3xl text-ivory" style={{ fontFamily: "Great Vibes, cursive" }}>
              Gentlemen
            </h3>
            <p className="mt-2 text-base text-ivory/85" style={{ fontFamily: "Cormorant Garamond, serif" }}>
              Well-tailored suits or tuxedos with classic dress shoes are preferred.
            </p>
          </div>
          <div>
            <GoldFrame src={ladies} alt="Ladies attire example" />
            <h3 className="mt-6 text-3xl text-ivory" style={{ fontFamily: "Great Vibes, cursive" }}>
              Ladies
            </h3>
            <p className="mt-2 text-base text-ivory/85" style={{ fontFamily: "Cormorant Garamond, serif" }}>
              Formal gowns and elegant, polished cocktail styles are encouraged.
            </p>
          </div>
        </div>
      </div>
      <div className="torn-bottom h-10 w-full bg-cream" />
    </section>
  );
}
