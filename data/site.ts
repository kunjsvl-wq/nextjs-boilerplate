/**
 * ─────────────────────────────────────────────────────────────
 *  BROTHER'S CAFE — SITE CONFIG
 *  Edit business info, hours, links and SEO text here.
 *  Everything on the page (and the Google JSON-LD schema) reads from this file.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Brother's Cafe",
  tagline: "Gandhinagar's Late-Night Adda",

  // SEO
  seoTitle: "Brother's Cafe | Late-Night Veg Cafe in Gandhinagar",
  seoDescription:
    "Brother's Cafe, Sector 28 Gandhinagar: a pure-veg late-night cafe with Jain options, French coffee, sandwiches, pizza, Chinese and street food. Cricket screenings, live music and open till midnight. ~₹250 for two.",

  // Contact
  phoneDisplay: "+91 72030 54506",
  phone: "+917203054506", // used for tel: links and schema
  whatsapp: "917203054506", // digits only, used for wa.me links
  whatsappMessage: "Hi Brother's Cafe! ",
  instagram: "https://www.instagram.com/brotherscafe.in/",
  instagramHandle: "@brotherscafe.in",
  // TODO: replace with your real Zomato listing URL
  zomato: "https://www.zomato.com/ahmedabad",

  // Address
  address: {
    street: "7, Samarpan Circle (KH-7), Sector 28 GIDC, near Sector 25",
    city: "Gandhinagar",
    region: "Gujarat",
    postalCode: "382028",
    country: "IN",
  },
  mapsQuery: "Brothers Cafe Samarpan Circle Sector 28 Gandhinagar",

  /**
   * OPENING HOURS — 24h "HH:MM" format.
   * close "00:00" means midnight. All labels on the site are generated from these.
   */
  hours: {
    open: "09:00",
    close: "00:00",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    daysLabel: "All days",
  },

  priceForTwo: 250,
  rating: 4.4,
  ratingSource: "Google",

  features: ["Pure veg", "Jain food available", "Home delivery", "Takeaway", "Free parking"],

  credit: { label: "Rookie Render", url: "" }, // add a URL to link the credit
};

/* ───────── helpers (no need to edit below) ───────── */

export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  if (h === 0 && m === 0) return "12 midnight";
  if (h === 12 && m === 0) return "12 noon";
  const suffix = h < 12 ? "AM" : "PM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${h12} ${suffix}` : `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export const hoursLabel = `${formatTime(site.hours.open)} – ${formatTime(site.hours.close)}`;

/** "midnight", "11 PM", etc. — used in "Open till …" */
export const closesAtShort = formatTime(site.hours.close).replace("12 midnight", "midnight");

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const telLink = `tel:${site.phone}`;
export const whatsappLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
export const directionsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;
export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
