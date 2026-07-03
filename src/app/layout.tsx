import type { Metadata, Viewport } from "next";
import { Fredoka, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import { MobileBookBar } from "@/components/MobileBookBar";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const SITE_URL = "https://bayou-bounce.vercel.app";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#093e8e",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bayou Bounce — Bounce House & Water Slide Rentals in St. Martinville, LA",
    template: "%s | Bayou Bounce",
  },
  description:
    "Bounce house, water slide, combo, and obstacle course rentals in St. Martinville, LA and the Acadiana region. Brand-new equipment, sanitized weekly.",
  keywords: [
    "bounce house rental",
    "water slide rental",
    "party rental",
    "St. Martinville",
    "Acadiana",
    "Louisiana",
    "inflatable rental",
    "obstacle course rental",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Bayou Bounce",
    title: "Bayou Bounce — Bounce House & Water Slide Rentals in St. Martinville, LA",
    description:
      "Bounce house, water slide, combo, and obstacle course rentals in St. Martinville, LA and the Acadiana region. Brand-new equipment, sanitized weekly.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bayou Bounce — Bounce House & Water Slide Rentals in St. Martinville, LA",
    description:
      "Bounce house, water slide, combo, and obstacle course rentals in St. Martinville, LA and the Acadiana region.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}#business`,
  name: "Bayou Bounce",
  description:
    "Bounce house, water slide, combo, obstacle course, and interactive game rentals in St. Martinville, LA and the Acadiana region.",
  url: SITE_URL,
  telephone: "+1-337-394-5613",
  email: "rentals@bayoubounce.com",
  image: `${SITE_URL}/logonew.jpeg`,
  logo: `${SITE_URL}/logonew.jpeg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "St. Martinville",
    addressRegion: "LA",
    addressCountry: "US",
  },
  areaServed: [
    {
      "@type": "AdministrativeArea",
      name: "St. Martin Parish, Louisiana",
    },
    {
      "@type": "Place",
      name: "Acadiana region",
    },
  ],
  foundingDate: "1997",
  priceRange: "$$",
  sameAs: [
    "https://www.facebook.com/inflatablerentalcompanysince1997StMartinvilleLA",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-surface text-brand-ink pb-[68px] lg:pb-0">
        <Navbar />
        <main className="flex-1">{children}</main>
        <ScrollToTop />
        <MobileBookBar />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </body>
    </html>
  );
}
