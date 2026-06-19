import { wedding } from "@/config/wedding";

export function Family() {
  const Card = ({ title, people }: { title: string; people: { name: string; role: string }[] }) => (
    <div className="rounded-sm border border-gold/30 bg-ivory/60 p-8 text-center backdrop-blur">
      <h3 className="text-4xl text-burgundy" style={{ fontFamily: "Great Vibes, cursive" }}>
        {title}
      </h3>
      <div className="gold-divider mx-auto mt-4 w-20" />
      <ul className="mt-6 space-y-4" style={{ fontFamily: "Cormorant Garamond, serif" }}>
        {people.map((p) => (
          <li key={p.name}>
            <p className="text-xl text-ink">{p.name}</p>
            <p className="text-sm uppercase tracking-[0.2em] text-ink/60" style={{ fontFamily: "Playfair Display, serif" }}>
              {p.role}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section className="relative bg-cream text-ink">
      <div className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
        <h2 className="text-center text-5xl text-ink sm:text-6xl" style={{ fontFamily: "Great Vibes, cursive" }}>
          Our Families
        </h2>
        <div className="gold-divider mx-auto mt-6 w-32" />
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <Card title="Bride's Side" people={wedding.family.bride} />
          <Card title="Groom's Side" people={wedding.family.groom} />
        </div>
      </div>
    </section>
  );
}
