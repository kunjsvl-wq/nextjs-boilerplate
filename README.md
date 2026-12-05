# Brother's Cafe — website

One-page, mobile-first site for Brother's Cafe, Gandhinagar. Next.js 16 + Tailwind CSS v4, static, ready for Vercel.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production check
```

## What to edit

| To change… | Edit |
| --- | --- |
| Menu items, prices, Jain flags, categories/tabs | `data/menu.json` (`price: null` shows "₹—"; use a number like `120`) |
| Signature-pick prices | Pulled automatically from `data/menu.json` (matched by name in `data/content.ts`) |
| Opening hours | `data/site.ts` → `hours` (24h `"HH:MM"`, `"00:00"` = midnight). All labels and Google schema update automatically |
| Phone, WhatsApp, Instagram, Zomato link, address, rating, price for two, SEO text | `data/site.ts` |
| Signature picks, gallery tiles, reviews | `data/content.ts` |
| PDF menu | Replace `public/menu.pdf` |

## Images (swap in your own, same file names)

- `public/hero.jpg` (1920×1080) + `public/hero.mp4` (short, muted, ≤ 2–3 MB)
- `public/images/picks/*.jpg` (4:3, ~1200×900): french-coffee, club-sandwich, cheese-toast, pizza, manchurian, bhajipav
- `public/images/vibe/*.jpg` (square, ~1200×1200): cricket-screening, live-singer-night, holi-rang-manch, late-night-crew, midnight-coffee, match-day-crowd
- `public/og-image.jpg` (1200×630): link preview on WhatsApp/Instagram/Google
- `public/logo.svg` and `app/icon.svg` (favicon)

Gallery tiles can also be videos: add `video: "/images/vibe/clip.mp4"` to a tile in `data/content.ts`.

## Deploy

Push to GitHub and import into Vercel. Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://brotherscafe.in`) once you have a custom domain so Open Graph and schema URLs use it.
