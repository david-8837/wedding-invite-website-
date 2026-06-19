import { wedding } from "@/config/wedding";
import { Phone, MessageCircle, Mail } from "lucide-react";

export function Contact() {
  const wa = `https://wa.me/${wedding.coordinator.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    `Hello, this is about the wedding of ${wedding.groom} & ${wedding.bride} on ${wedding.longDate}.`,
  )}`;
  return (
    <section className="relative bg-burgundy text-ivory">
      <div className="mx-auto max-w-2xl px-6 py-20 text-center sm:py-24">
        <h2 className="text-5xl sm:text-6xl" style={{ fontFamily: "Great Vibes, cursive" }}>
          Contact
        </h2>
        <div className="gold-divider mx-auto mt-6 w-32" />
        <p className="mt-6 text-ivory/80" style={{ fontFamily: "Cormorant Garamond, serif" }}>
          Wedding Coordinator
        </p>
        <p className="text-3xl text-ivory" style={{ fontFamily: "Great Vibes, cursive" }}>
          {wedding.coordinator.name}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`tel:${wedding.coordinator.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-3 text-sm tracking-[0.2em] uppercase text-ivory transition hover:bg-ivory/10"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            <Phone className="h-4 w-4" /> Call
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm tracking-[0.2em] uppercase text-white transition hover:scale-105"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <a
            href={`mailto:${wedding.coordinator.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-3 text-sm tracking-[0.2em] uppercase text-ivory transition hover:bg-ivory/10"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            <Mail className="h-4 w-4" /> Email
          </a>
        </div>
      </div>
    </section>
  );
}
