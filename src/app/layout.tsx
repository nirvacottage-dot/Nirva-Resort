import type { Metadata, Viewport } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import { RESORT_INFO } from "@/data/resort-data";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#F7F3EA",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nirvaresort.in"),
  alternates: {
    canonical: "https://nirvaresort.in/",
  },
  title: `${RESORT_INFO.name} | Luxury Boutique Sanctuary in Badlapur`,
  description: `${RESORT_INFO.tagline} — Nestled near Kondeshwar Road, Badlapur East. Featuring a magnificent infinity pool overlooking lush valley vistas, Bliss Cafe multi-cuisine dining, luxury sunset suites with bathtubs, private villas, and wedding venues.`,
  keywords: [
    "Nirva Resort",
    "Nirva The Cottage and Resort",
    "Resort in Badlapur",
    "Infinity Pool Resort near Mumbai",
    "Kondeshwar Road Resort",
    "Luxury Resort Pune Mumbai",
    "Bliss Cafe Badlapur",
    "Weekend Staycation Badlapur",
    "Cottage with Bathtub Mumbai",
    "Destination Wedding Venue Badlapur",
  ],
  authors: [{ name: RESORT_INFO.name }],
  openGraph: {
    title: RESORT_INFO.name,
    description: "Escape to Infinite Serenity at Nirva Resort.",
    url: "https://nirvaresort.in/",
    siteName: RESORT_INFO.name,
    images: [
      {
        url: "https://nirvaresort.in/images/nirva-hero.jpg",
        width: 1024,
        height: 576,
        alt: `${RESORT_INFO.name} — Kondeshwar Road, Badlapur East`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${RESORT_INFO.name} | Luxury Boutique Sanctuary in Badlapur`,
    description: "Escape to Infinite Serenity at Nirva Resort.",
    images: ["https://nirvaresort.in/images/nirva-hero.jpg"],
  },
};

const resortJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Resort", "LodgingBusiness"],
  name: RESORT_INFO.name,
  alternateName: RESORT_INFO.shortName,
  description: `${RESORT_INFO.tagline} — ${RESORT_INFO.subtagline}`,
  url: "https://nirvaresort.in/",
  telephone: RESORT_INFO.phonePrimary,
  email: RESORT_INFO.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Dahiwali Gaon Bridge, Kondeshwar Road",
    addressLocality: "Badlapur East",
    addressRegion: "Maharashtra",
    postalCode: "421503",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.141512,
    longitude: 73.238478,
  },
  priceRange: "₹2,500 - ₹16,000",
  checkinTime: "12:00",
  checkoutTime: "10:00",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Infinity Pool", value: true },
    { "@type": "LocationFeatureSpecification", name: "Bliss Cafe Restaurant", value: true },
    { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
    { "@type": "LocationFeatureSpecification", name: "Games & Recreation", value: true },
    { "@type": "LocationFeatureSpecification", name: "Wedding & Event Lawns", value: true },
  ],
  sameAs: [
    RESORT_INFO.instagramUrl,
    RESORT_INFO.facebookUrl,
    RESORT_INFO.mapsUrl,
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
      className={`${playfair.variable} ${montserrat.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F7F3EA] text-[#3E2F24] antialiased selection:bg-[#C99A4A]/25 selection:text-[#3E2F24]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(resortJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
