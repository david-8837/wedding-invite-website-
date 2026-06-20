export const wedding = {
  bride: "Neha",
  groom: "David",
  // ISO date/time of the ceremony (used for countdown)
  date: "2027-02-12T16:00:00+05:30",
  dateLabel: "12 . 02 . 2027",
  longDate: "Friday, 12 February 2027",
  venue: {
    name: "Chateau de Paon",
    address: "Petit Chemin de Saint-Gilles, 13200 Arles, France",
    mapQuery: "Chateau de Paon, Arles, France",
  },
  coordinator: {
    name: "Amelia",
    phone: "+31 6845965887",
    whatsapp: "31684596 5887".replace(/\s+/g, ""),
    email: "hello@viktorandpaula.com",
  },
  schedule: [
    { time: "10:00", label: "Traditional Ceremony" },
    { time: "12:00", label: "Wedding Blessing" },
    { time: "14:00", label: "Lunch Reception" },
    { time: "17:00", label: "Photo Session" },
    { time: "19:00", label: "Dinner & Celebration" },
    { time: "21:00", label: "Dance & Music" },
  ],
  story: [
    { icon: "✨", title: "First Meet", date: "03 January 2025", text: "The day our eyes met and the beautiful journey of our lives together began." },
    { icon: "💍", title: "Heijingpot", date: "11 February 2027", text: "Our traditional engagement ceremony, surrounded by the blessings of our elders and loved ones." },
    { icon: "❤", title: "Marriage", date: "12 February 2027", text: "The auspicious day we finally tie the knot and promise to be together for eternity." },
    { icon: "🎉", title: "Mangani Chakkouba", date: "17 February 2027", text: "A grand feast to celebrate our union with family and friends in a joyous gathering." },
  ],
  family: {
    bride: [
      { name: "Mr. & Mrs. Laurent", role: "Parents of the Bride" },
      { name: "Sophie Laurent", role: "Sister of the Bride" },
    ],
    groom: [
      { name: "Mr. & Mrs. Novak", role: "Parents of the Groom" },
      { name: "Lukas Novak", role: "Brother of the Groom" },
    ],
  },
};
