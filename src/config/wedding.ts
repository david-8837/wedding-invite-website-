export const wedding = {
  bride: "Paula",
  groom: "Viktor",
  // ISO date/time of the ceremony (used for countdown)
  date: "2026-07-05T16:00:00+02:00",
  dateLabel: "05 . 07 . 2026",
  longDate: "Sunday, 5 July 2026",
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
    { icon: "❤", title: "First Meeting", date: "Spring 2019", text: "We met at a friend's dinner party in Paris — a single shared look across a candlelit table." },
    { icon: "❤", title: "First Date", date: "Summer 2019", text: "A walk along the Seine that turned into hours of conversation and the first quiet promise." },
    { icon: "❤", title: "Engagement", date: "Winter 2024", text: "He proposed under the soft snowfall in Provence, with a ring that had belonged to his grandmother." },
    { icon: "❤", title: "Wedding Day", date: "05 July 2026", text: "And now — at last — we begin forever, surrounded by everyone we love." },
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
