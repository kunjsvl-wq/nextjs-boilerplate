/**
 * ─────────────────────────────────────────────────────────────
 *  PAGE CONTENT — signature picks, vibe gallery, reviews.
 *  Images live in /public/images/... — drop your own renders in with
 *  the same file name (or change the path here).
 * ─────────────────────────────────────────────────────────────
 */
import menu from "./menu.json";

export type MenuItem = {
  name: string;
  price: number | null;
  veg: boolean;
  jain: boolean;
  category: string;
};

export const menuData = menu as { categories: string[]; items: MenuItem[] };

/** Shows "₹—" until you add a price in data/menu.json */
export function formatPrice(price: number | null | undefined) {
  return typeof price === "number" ? `₹${price}` : "₹—";
}

/**
 * SIGNATURE PICKS
 * `menuName` must match an item "name" in data/menu.json — the price and
 * Jain badge are pulled from there, so you only edit prices in one place.
 */
export const signaturePicks = [
  { menuName: "French Coffee", title: "French Coffee", image: "/images/picks/french-coffee.jpg" },
  { menuName: "Club Sandwich", title: "Club Sandwich", image: "/images/picks/club-sandwich.jpg" },
  { menuName: "Cheese Toast", title: "Cheese Toast", image: "/images/picks/cheese-toast.jpg" },
  { menuName: "Cheese Burst Pizza", title: "Pizza", image: "/images/picks/pizza.jpg" },
  { menuName: "Veg Manchurian (Dry / Gravy)", title: "Manchurian", image: "/images/picks/manchurian.jpg" },
  { menuName: "Bhajipav", title: "Bhajipav", image: "/images/picks/bhajipav.jpg" },
].map((pick) => {
  const item = menuData.items.find((i) => i.name === pick.menuName);
  return { ...pick, price: item?.price ?? null, veg: item?.veg ?? true, jain: item?.jain ?? false };
});

/**
 * VIBE & EVENTS GALLERY
 * Add `video: "/images/vibe/your-clip.mp4"` to any tile to show a muted looping
 * clip instead (it only loads when scrolled into view). Keep clips short & small.
 */
export const vibeGallery: { title: string; image: string; video?: string }[] = [
  { title: "Cricket screenings", image: "/images/vibe/cricket-screening.jpg" },
  { title: "Live singer nights", image: "/images/vibe/live-singer-night.jpg" },
  { title: "Holi · Rang Manch", image: "/images/vibe/holi-rang-manch.jpg" },
  { title: "Late-night crew", image: "/images/vibe/late-night-crew.jpg" },
  { title: "Midnight coffee runs", image: "/images/vibe/midnight-coffee.jpg" },
  { title: "Match-day full house", image: "/images/vibe/match-day-crowd.jpg" },
];

/**
 * REVIEWS
 * PLACEHOLDERS: replace with real reviews copied from your Google listing
 * (with the reviewer's name as shown on Google) before going live.
 */
export const reviews = [
  {
    name: "Reviewer name",
    stars: 5,
    text: "Placeholder review: best spot near Sector 25 for a late-night coffee with friends. French coffee is a must.",
  },
  {
    name: "Reviewer name",
    stars: 5,
    text: "Placeholder review: watched the match here with the whole gang. Big screen, great energy, quick service.",
  },
  {
    name: "Reviewer name",
    stars: 4,
    text: "Placeholder review: pure veg with proper Jain options, which is rare this late. Bhajipav was spot on.",
  },
  {
    name: "Reviewer name",
    stars: 5,
    text: "Placeholder review: live music on weekends, easy parking and pocket-friendly. Our new regular adda.",
  },
];
