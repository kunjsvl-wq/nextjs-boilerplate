import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { site, siteUrl } from "@/data/site";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.seoTitle,
  description: site.seoDescription,
  keywords: [
    "Brother's Cafe",
    "Brothers Cafe Gandhinagar",
    "late night cafe Gandhinagar",
    "pure veg cafe Gandhinagar",
    "Jain food Gandhinagar",
    "cafe Sector 28 Gandhinagar",
    "cafe near Sector 25",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: site.seoTitle,
    description: site.seoDescription,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name}, Gandhinagar` }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seoTitle,
    description: site.seoDescription,
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#120b07",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${bebas.variable} ${inter.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Enables scroll fade-ins only when JS runs, so content never stays hidden */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
