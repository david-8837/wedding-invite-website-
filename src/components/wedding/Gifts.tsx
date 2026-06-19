import floral from "@/assets/wedding/floral-border.png";
import { wedding } from "@/config/wedding";

export function Gifts() {
  return (
    <section className="relative bg-cream text-ink">
      <div className="mx-auto max-w-2xl px-6 py-20 text-center sm:py-28">
        <h2 className="text-5xl text-ink sm:text-6xl" style={{ fontFamily: "Great Vibes, cursive" }}>
          Details
        </h2>
        <div className="gold-divider mx-auto mt-6 w-32" />
        <p
          className="mt-10 text-lg leading-relaxed text-ink/85 sm:text-xl"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          For additional information or questions, please contact our wedding
          coordinator.
        </p>
        <p className="mt-6 text-2xl text-burgundy" style={{ fontFamily: "Cormorant Garamond, serif" }}>
          {wedding.coordinator.name}
        </p>
        <p className="text-xl text-ink/80" style={{ fontFamily: "Cormorant Garamond, serif" }}>
          {wedding.coordinator.phone}
        </p>

        <div className="my-12 gold-divider mx-auto w-32" />

        <p
          className="text-lg leading-relaxed text-ink/85 sm:text-xl"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          Your presence is the greatest gift to us. However, if you wish to honor
          us with a present, a contribution toward our future together would be
          sincerely appreciated.
        </p>
      </div>
      <img
        src={floral}
        alt=""
        className="pointer-events-none -mb-2 w-full select-none"
        loading="lazy"
      />
    </section>
  );
}
