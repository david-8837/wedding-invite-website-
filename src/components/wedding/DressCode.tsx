import groom from "@/assets/wedding/groom.png";
import bride from "@/assets/wedding/bride.png";



function GoldFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      className="relative mx-auto w-[240px] rounded-sm p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] sm:w-[280px]"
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
      <div className="mx-auto max-w-3xl px-6 pb-12 pt-16 text-center sm:pb-20 sm:pt-24">
        <h2 className="text-5xl sm:text-6xl text-balance" style={{ fontFamily: "Great Vibes, cursive" }}>
          Traditional Attire
        </h2>
        <div className="gold-divider mx-auto mt-6 w-32" />

        <p
          className="mx-auto mt-8 max-w-xl text-lg leading-[1.5] text-balance text-ivory/85 sm:text-xl"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          We kindly invite you to grace our celebration in traditional Meitei attire. Let us honor our culture in
          the colors of the earth, green, burgundy, and gold.
        </p>



        <div className="mx-auto mt-16 flex max-w-2xl flex-col gap-12">
          {/* Gentlemen */}
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:text-left">
            <GoldFrame src={groom} alt="Groom traditional attire" />
            <div className="flex-1">
              <h3 className="text-3xl text-ivory" style={{ fontFamily: "Great Vibes, cursive" }}>
                Gentlemen
              </h3>
              <p className="mt-2 text-base text-ivory/85" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                Traditional Pheijom with
                <br />
                classic Pumyat and
                <br />
                elegant Khudei draping.
              </p>
            </div>
          </div>

          {/* Ladies */}
          <div className="flex flex-col items-center gap-6 sm:flex-row-reverse sm:text-right">
            <GoldFrame src={bride} alt="Bride traditional attire" />
            <div className="flex-1">
              <h3 className="text-3xl text-ivory" style={{ fontFamily: "Great Vibes, cursive" }}>
                Ladies
              </h3>
              <p className="mt-2 text-base text-ivory/85" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                Elegant Phanek Mapal Naibi,
                <br />
                graced with a beautiful
                <br />
                traditional Innaphi.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="torn-top -mt-2 h-10 w-full bg-cream" />
    </section>
  );
}
