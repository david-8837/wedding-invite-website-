
## Luxury Wedding Invitation Website

A cinematic, mobile-first single-page invitation in deep burgundy, cream, and gold — inspired by the reference screenshots. Sound, animations, and floating petals throughout.

### Defaults I'm locking in (so we can move fast)
- **Couple / date / venue placeholders**: "Viktor & Paula", "05.07.2026", "Chateau de Paon, Petit Chemin de Saint-Gilles, 13200 Arles, France" — easy to swap in one config file (`src/config/wedding.ts`).
- **RSVP storage**: Lovable Cloud (Supabase) table `rsvps` with a public insert policy. Admin view not included unless you ask.
- **Imagery**: AI-generated luxury imagery (envelope paper texture, wax seal, chateau hero, couple portraits, gallery, peony floral borders, sketch venue illustration). All replaceable later.
- **Music**: soft toggle button bottom-right; uses a placeholder royalty-free track URL — you can swap the file later.
- **Maps**: simple Google Maps embed via iframe (no API key needed) + "Get Directions" deep link.
- **WhatsApp**: contact section uses `wa.me` link with prefilled message.
- **No PWA** (you didn't ask for offline/install — saves complexity).

### Sections (in order)
1. **Envelope opening screen** — paper texture, gold wax seal with floral emboss, "Click to open" → seal cracks, envelope flaps open, music starts, scrolls into invitation.
2. **Hero** — cinematic chateau + fountain background, parallax, floating petals, script names "Viktor & Paula", "Wedding Day · 05.07.2026", subtle zoom.
3. **Welcome message** — burgundy card, torn-paper edges, fade-in script heading.
4. **Countdown** — live D/H/M/S on cream panel with floral borders.
5. **Our Story** — vertical timeline (First Meeting → First Date → Engagement → Wedding Day) with photos, scroll-reveal.
6. **Schedule of Events** — gold vertical line, diamond markers, floral center accent.
7. **Venue** — name, address, Google Maps iframe, Get Directions button, sketch illustration.
8. **Dress Code** — palette swatches (burgundy / wine / champagne / cream / black), Gentlemen + Ladies guidance, two gold-framed sample outfit photos.
9. **Gallery** — masonry grid, lightbox on click.
10. **Family** — Bride Side / Groom Side cards.
11. **Gifts** — floral background, message, optional QR placeholder.
12. **RSVP** — Name, Phone, Guests, Attending, Meal, Message; validated with Zod; saves to Supabase; success animation.
13. **Contact** — coordinator name/phone, WhatsApp + email buttons.
14. **Footer** — large romantic couple photo, "We Can't Wait To Celebrate With You", names, thank-you line.

### Global effects
Floating rose petals (canvas, perf-tuned), music toggle, smooth scroll, fade/parallax via Framer Motion, glassmorphism cards, gold accents, torn-paper section dividers (SVG).

### Design system
Tokens in `src/styles.css`:
- `--burgundy 730021`, `--wine 800020`, `--cream F8F4EE`, `--ivory FFFDF8`, `--gold D4AF37`
- Fonts via Google Fonts `<link>` in `__root.tsx`: Great Vibes (display script), Cormorant Garamond (serif), Playfair Display (body)
- Reusable: `.script`, `.serif`, `.torn-edge-top/bottom`, `.glass-card`, `.gold-frame`

### Technical
- TanStack Start route `/` renders all sections as components in `src/components/wedding/*`.
- Lovable Cloud enabled; migration creates `public.rsvps` (id, name, phone, guests, attending, meal, message, created_at) with `GRANT INSERT TO anon` + RLS policy "anyone can insert".
- Generated assets via `imagegen` saved under `src/assets/wedding/` then externalized through `lovable-assets`.
- SEO: title, meta description, OG tags in route `head()`.
- Mobile-first; tested at 390px viewport.

### Out of scope (ask if you want them)
- Admin dashboard to view RSVPs
- Multi-language
- Real custom music file (placeholder URL used)
- PWA / offline
- Per-guest unique invite links
