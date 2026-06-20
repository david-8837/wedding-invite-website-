import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { EnvelopeIntro } from "@/components/wedding/EnvelopeIntro";
import { Hero } from "@/components/wedding/Hero";
import { Welcome } from "@/components/wedding/Welcome";
import { OurFamilies } from "@/components/wedding/OurFamilies";
import { Countdown } from "@/components/wedding/Countdown";
import { Story } from "@/components/wedding/Story";
import { OurJourney } from "@/components/wedding/OurJourney";
import { Location } from "@/components/wedding/Location";
import { DressCode } from "@/components/wedding/DressCode";
import { Gifts } from "@/components/wedding/Gifts";
import { RSVP } from "@/components/wedding/RSVP";
import { Footer } from "@/components/wedding/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "David & Neha — Wedding Invitation · 12 Feb 2027" },
      {
        name: "description",
        content:
          "You are invited to the wedding of David & Neha at Chateau de Paon, Arles, France — 12 Feb 2027.",
      },
      { property: "og:title", content: "David & Neha — Wedding Invitation" },
      {
        property: "og:description",
        content: "Join us at Chateau de Paon, Arles · 12 Feb 2027",
      },
    ],
  }),
  component: Invitation,
});

function Invitation() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-cream">
      <EnvelopeIntro open={open} onOpen={() => setOpen(true)} />
      <main>
        <Hero />
        <Welcome />
        <OurFamilies />
        <Location />
        <Countdown />
        <Story />
        <OurJourney />
        <DressCode />
        <Gifts />
        <RSVP />
        <Footer />
      </main>
    </div>
  );
}
