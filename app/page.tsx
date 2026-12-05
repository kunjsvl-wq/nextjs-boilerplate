import Image from "next/image";
import Navbar from "@/components/Navbar";
import HeroVideo from "@/components/HeroVideo";
import MenuTabs from "@/components/MenuTabs";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import LazyVideo from "@/components/LazyVideo";
import Reveal from "@/components/Reveal";
import {
  ArrowDownIcon,
  BikeIcon,
  CarIcon,
  ClockIcon,
  DownloadIcon,
  InstagramIcon,
  LeafIcon,
  PhoneIcon,
  PinIcon,
  RupeeIcon,
  StarIcon,
  VegMark,
  WhatsAppIcon,
} from "@/components/Icons";
import {
  closesAtShort,
  directionsLink,
  fullAddress,
  hoursLabel,
  mapEmbedSrc,
  site,
  siteUrl,
  telLink,
  whatsappLink,
} from "@/data/site";
import { formatPrice, menuData, reviews, signaturePicks, vibeGallery } from "@/data/content";

function jsonLd() {
  const closes = site.hours.close === "00:00" ? "23:59" : site.hours.close;
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}/#restaurant`,
    name: site.name,
    description: site.seoDescription,
    url: siteUrl,
    image: [`${siteUrl}/og-image.jpg`, `${siteUrl}/hero.jpg`],
    logo: `${siteUrl}/logo.svg`,
    telephone: site.phone,
    priceRange: `₹${site.priceForTwo} for two`,
    servesCuisine: ["Cafe", "Vegetarian", "Jain", "Fast Food", "Chinese", "Street Food"],
    hasMenu: `${siteUrl}/#menu`,
    acceptsReservations: false,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    hasMap: directionsLink,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.hours.days,
        opens: site.hours.open,
        closes,
      },
    ],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Home delivery", value: true },
      { "@type": "LocationFeatureSpecification", name: "Takeaway", value: true },
    ],
    sameAs: [site.instagram],
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function SectionHeading({
  kicker,
  title,
  sub,
  dark = false,
}: {
  kicker: string;
  title: string;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14" data-reveal>
      <p className={`text-xs font-bold uppercase tracking-[0.3em] ${dark ? "text-tan" : "text-coffee-light"}`}>
        {kicker}
      </p>
      <h2
        className={`mt-3 font-display text-5xl leading-[0.95] tracking-wide text-balance sm:text-6xl ${
          dark ? "text-cream" : "text-coffee"
        }`}
      >
        {title}
      </h2>
      {sub && <p className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg ${dark ? "text-cream/70" : "text-coffee/70"}`}>{sub}</p>}
    </div>
  );
}

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-tan px-7 py-3.5 text-base font-bold text-night shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:bg-tan-light";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream/70 px-7 py-3.5 text-base font-bold text-cream transition hover:-translate-y-0.5 hover:bg-cream hover:text-night";
const btnDark =
  "inline-flex items-center justify-center gap-2 rounded-full bg-coffee px-6 py-3.5 text-base font-bold text-cream transition hover:-translate-y-0.5 hover:bg-coffee-light";

export default function Home() {
  const quickInfo = [
    { icon: StarIcon, label: `${site.rating} on ${site.ratingSource}`, accent: true },
    { icon: RupeeIcon, label: `₹${site.priceForTwo} for two` },
    { icon: CarIcon, label: "Free parking" },
    { icon: BikeIcon, label: "Delivery & takeaway" },
    { icon: LeafIcon, label: "Pure veg · Jain" },
    { icon: ClockIcon, label: `Open till ${closesAtShort}` },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />
      <Navbar />
      <Reveal />

      <main id="top">
        {/* ───────── HERO ───────── */}
        <section className="relative flex min-h-[600px] h-[100svh] items-end overflow-hidden bg-night text-cream sm:items-center">
          <Image
            src="/hero.jpg"
            alt="Night-time crowd at Brother's Cafe, Gandhinagar"
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
          <HeroVideo src="/hero.mp4" poster="/hero.jpg" />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-night/30" aria-hidden />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,162,122,0.18),transparent_60%)]" aria-hidden />

          <div className="relative mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6 sm:pb-0">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-tan/40 bg-night/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-tan backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" aria-hidden />
              Sector 28 · Gandhinagar
            </p>
            <h1 className="max-w-3xl font-display text-[clamp(3.6rem,15vw,8.5rem)] leading-[0.88] tracking-wide">
              Gandhinagar&apos;s <span className="text-tan">Late-Night</span> Adda
            </h1>
            <p className="mt-5 text-lg font-medium text-cream/85 sm:text-xl">
              Pure veg · Jain available · Open till {closesAtShort}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#menu" className={btnPrimary}>
                View Menu
              </a>
              <a href={directionsLink} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                <PinIcon className="h-5 w-5" />
                Get Directions
              </a>
            </div>
          </div>

          <a
            href="#picks"
            className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-cream/60 transition hover:text-tan sm:block"
            aria-label="Scroll to signature picks"
          >
            <ArrowDownIcon className="h-6 w-6 animate-bounce" />
          </a>
        </section>

        {/* ───────── QUICK INFO STRIP ───────── */}
        <section aria-label="Quick info" className="border-y border-tan/20 bg-coffee text-cream">
          <ul className="no-scrollbar mx-auto flex max-w-6xl snap-x gap-3 overflow-x-auto px-4 py-4 sm:px-6 lg:justify-between">
            {quickInfo.map(({ icon: Icon, label, accent }) => (
              <li
                key={label}
                className="flex shrink-0 snap-start items-center gap-2.5 rounded-full bg-white/5 px-4 py-2 text-sm font-semibold whitespace-nowrap"
              >
                <Icon className={`h-5 w-5 ${accent ? "text-yellow-400" : "text-tan"}`} />
                {label}
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── SIGNATURE PICKS ───────── */}
        <section id="picks" className="px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              kicker="Crowd favourites"
              title="Signature Picks"
              sub="The orders that keep the gang coming back, night after night."
            />
            <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
              {signaturePicks.map((p, i) => (
                <li
                  key={p.title}
                  data-reveal
                  style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}
                  className="group overflow-hidden rounded-2xl bg-white shadow-md shadow-coffee/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-coffee/20"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-tan/30">
                    <Image
                      src={p.image}
                      alt={`${p.title} at Brother's Cafe`}
                      fill
                      sizes="(min-width: 1024px) 360px, 50vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5 sm:p-5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {p.veg && (
                        <span className="inline-flex items-center gap-1 rounded bg-green-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-green-700">
                          <VegMark className="h-3 w-3" /> Veg
                        </span>
                      )}
                      {p.jain && (
                        <span className="rounded bg-tan/30 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-coffee">
                          Jain
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex items-end justify-between gap-2">
                      <h3 className="font-display text-2xl leading-none tracking-wide text-coffee sm:text-3xl">{p.title}</h3>
                      <span className="font-display text-xl text-coffee-light sm:text-2xl">{formatPrice(p.price)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── FULL MENU ───────── */}
        <section id="menu" className="bg-[#efe4d6] px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              kicker="100% vegetarian"
              title="The Full Menu"
              sub="Coffee, toasties, pizza, Indo-Chinese and street food. Ask for the Jain version of most dishes."
            />
            <div data-reveal>
              <MenuTabs categories={menuData.categories} items={menuData.items} />
            </div>
            <div className="mt-12 flex flex-col items-center gap-3 text-center" data-reveal>
              <a href="/menu.pdf" target="_blank" rel="noopener" className={btnDark}>
                <DownloadIcon className="h-5 w-5" />
                Download PDF menu
              </a>
              <p className="text-sm text-coffee/60">Prices may vary. Taxes as applicable.</p>
            </div>
          </div>
        </section>

        {/* ───────── VIBE & EVENTS ───────── */}
        <section id="vibe" className="grain bg-night px-4 py-20 text-cream sm:px-6 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              dark
              kicker="Vibe & events"
              title="Match nights. Live music. Your crew."
              sub="Big-screen cricket, live singer nights and festival specials like our Holi Rang Manch."
            />
            <ul className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-3">
              {vibeGallery.map((v, i) => {
                const span =
                  i === 0
                    ? "col-span-2 row-span-2"
                    : i === vibeGallery.length - 1
                      ? "col-span-2 md:col-span-1"
                      : "";
                return (
                  <li
                    key={v.title}
                    data-reveal
                    style={{ "--reveal-delay": `${(i % 3) * 80}ms` } as React.CSSProperties}
                    className={`group relative overflow-hidden rounded-2xl bg-night-2 ${span}`}
                  >
                    {v.video ? (
                      <LazyVideo src={v.video} poster={v.image} className="absolute inset-0 h-full w-full object-cover" />
                    ) : (
                      <Image
                        src={v.image}
                        alt={`${v.title} at Brother's Cafe`}
                        fill
                        sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" aria-hidden />
                    <p className="absolute bottom-3 left-4 font-display text-2xl tracking-wide sm:text-3xl">{v.title}</p>
                  </li>
                );
              })}
            </ul>
            <div className="mt-12 text-center" data-reveal>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                <InstagramIcon className="h-5 w-5" />
                Follow on Instagram
              </a>
              <p className="mt-3 text-sm text-cream/60">{site.instagramHandle} for match schedules & gig nights</p>
            </div>
          </div>
        </section>

        {/* ───────── REVIEWS ───────── */}
        <section id="reviews" className="px-4 py-20 sm:px-6 sm:py-28">
          <SectionHeading kicker={`★ ${site.rating} on ${site.ratingSource}`} title="What the regulars say" />
          <div data-reveal>
            <ReviewsCarousel reviews={reviews} />
          </div>
          <p className="mt-8 text-center" data-reveal>
            <a
              href={directionsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-coffee underline decoration-tan decoration-2 underline-offset-4 hover:text-coffee-light"
            >
              Read all reviews on Google
            </a>
          </p>
        </section>

        {/* ───────── VISIT US ───────── */}
        <section id="visit" className="bg-coffee px-4 py-20 text-cream sm:px-6 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading dark kicker="Pull up" title="Visit Us" sub="Free parking, easy to find, open every day." />
            <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
              <div
                className="relative overflow-hidden rounded-3xl bg-night-2 shadow-2xl lg:col-span-3"
                data-reveal
              >
                <iframe
                  title={`Map showing ${site.name}`}
                  src={mapEmbedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[4/3] h-full min-h-[300px] w-full border-0 lg:aspect-auto"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-col gap-6 lg:col-span-2" data-reveal>
                <div className="flex gap-4">
                  <PinIcon className="mt-1 h-6 w-6 shrink-0 text-tan" />
                  <div>
                    <h3 className="font-display text-2xl tracking-wide text-tan">Address</h3>
                    <address className="mt-1 not-italic leading-relaxed text-cream/85">{fullAddress}</address>
                    <a
                      href={directionsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-semibold underline decoration-tan underline-offset-4"
                    >
                      Get directions
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <ClockIcon className="mt-1 h-6 w-6 shrink-0 text-tan" />
                  <div>
                    <h3 className="font-display text-2xl tracking-wide text-tan">Hours</h3>
                    <p className="mt-1 text-cream/85">
                      {hoursLabel}
                      <br />
                      <span className="text-cream/60">{site.hours.daysLabel}</span>
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <RupeeIcon className="mt-1 h-6 w-6 shrink-0 text-tan" />
                  <div>
                    <h3 className="font-display text-2xl tracking-wide text-tan">Good to know</h3>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {[`~₹${site.priceForTwo} for two`, ...site.features].map((f) => (
                        <li key={f} className="rounded-full bg-white/10 px-3 py-1 text-sm">
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href={telLink} className="inline-flex items-center justify-center gap-2 grow whitespace-nowrap rounded-full bg-tan px-5 py-3.5 font-bold text-night transition hover:bg-tan-light">
                    <PhoneIcon className="h-5 w-5" /> Call
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 grow whitespace-nowrap rounded-full bg-[#1f9d55] px-5 py-3.5 font-bold text-white transition hover:bg-[#178a49]"
                  >
                    <WhatsAppIcon className="h-5 w-5" /> WhatsApp
                  </a>
                  <a
                    href={site.zomato}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 grow whitespace-nowrap rounded-full bg-[#cb202d] px-5 py-3.5 font-bold text-white transition hover:bg-[#b01b27]"
                  >
                    Order on Zomato
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ───────── FOOTER ───────── */}
      <footer className="bg-night px-4 pt-14 pb-24 text-cream/80 sm:px-6 md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <a href="#top" className="flex items-center gap-3" aria-label={`${site.name}, back to top`}>
            <Image src="/logo.svg" alt="" width={48} height={48} className="h-12 w-12" />
            <span className="font-display text-3xl tracking-wide text-cream">
              Brother&apos;s <span className="text-tan">Cafe</span>
            </span>
          </a>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-tan">
              <InstagramIcon className="h-5 w-5" /> {site.instagramHandle}
            </a>
            <a href={telLink} className="inline-flex items-center gap-2 hover:text-tan">
              <PhoneIcon className="h-5 w-5" /> {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-sm text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Brother&apos;s Cafe, Gandhinagar</p>
          <p className="text-xs">
            Website by{" "}
            {site.credit.url ? (
              <a href={site.credit.url} target="_blank" rel="noopener noreferrer" className="hover:text-tan">
                {site.credit.label}
              </a>
            ) : (
              site.credit.label
            )}
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp (mobile) */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Brother's Cafe on WhatsApp"
        className="fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-xl shadow-black/30 transition hover:scale-105 md:hidden"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}
