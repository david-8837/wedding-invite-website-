import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { EnvelopeIntro } from "@/components/wedding/EnvelopeIntro";
import { Hero } from "@/components/wedding/Hero";
import { Welcome } from "@/components/wedding/Welcome";
import { Countdown } from "@/components/wedding/Countdown";
import { Story } from "@/components/wedding/Story";
import { Schedule } from "@/components/wedding/Schedule";
import { Venue } from "@/components/wedding/Venue";
import { DressCode } from "@/components/wedding/DressCode";
import { Gallery } from "@/components/wedding/Gallery";
import { Family } from "@/components/wedding/Family";
import { Gifts } from "@/components/wedding/Gifts";
import { RSVP } from "@/components/wedding/RSVP";
import { Contact } from "@/components/wedding/Contact";
import { Footer } from "@/components/wedding/Footer";
import { MusicToggle } from "@/components/wedding/MusicToggle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Viktor & Paula — Wedding Invitation · 5 July 2026" },
      {
        name: "description",
        content:
          "You are invited to the wedding of Viktor & Paula at Chateau de Paon, Arles, France — 5 July 2026.",
      },
      { property: "og:title", content: "Viktor & Paula — Wedding Invitation" },
      {
        property: "og:description",
        content: "Join us at Chateau de Paon, Arles · 5 July 2026",
      },
    ],
  }),
  component: Invitation,
});

function Invitation() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-cream">
      <EnvelopeIntro open={open} onOpen={() => setOpen(true)} />
      {open && (
        <main>
          <Hero />
          <Welcome />
          <Countdown />
          <Story />
          <Schedule />
          <Venue />
          <DressCode />
          <Gallery />
          <Family />
          <Gifts />
          <RSVP />
          <Contact />
          <Footer />
          <MusicToggle autoStart />
        </main>
      )}
    </div>
  );
}
