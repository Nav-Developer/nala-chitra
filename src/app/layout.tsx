import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, Caveat, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-script",
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-tamil",
  display: "swap",
});

const SITE_URL = "https://nalachitrarestaurant.in";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Nalachitra+Restaurant+NH+183+Meenakshipuram+Vilakku+Theni+625523";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#164B23",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Nalachitra Restaurant (Pure Veg) | நளசித்ரா உணவகம் — Pure Veg Restaurant Theni Highway",
  description:
    "Nalachitra Restaurant (Pure Veg) at Meenakshipuram Vilakku, Lakshmipuram, NH 183 Theni. Rated 4.9★ on Google. Authentic South Indian banana-leaf meals, crispy oothappam, filter tea, family dining & parcel service from 6 AM – 11 PM.",
  keywords: [
    "pure veg restaurant Theni",
    "Nalachitra restaurant Lakshmipuram",
    "Nalachitra Restaurant Pure Veg",
    "Theni highway veg restaurant",
    "NH 183 vegetarian restaurant",
    "Meenakshipuram Vilakku restaurant",
    "best South Indian breakfast Theni",
    "banana leaf meals Theni",
    "நளசித்ரா உணவகம் தேனி",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Nalachitra Restaurant (Pure Veg) — Theni's Highway Favourite",
    description:
      "Simple Food... Big Happiness! 100% Pure Veg South Indian breakfast, banana-leaf meals, and authentic tea on NH 183, Theni. Open daily 6 AM – 11 PM.",
    url: SITE_URL,
    siteName: "Nalachitra Restaurant (Pure Veg)",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/banana-leaf-meal.webp",
        width: 1400,
        height: 1050,
        alt: "Traditional banana-leaf meal at Nalachitra Restaurant Pure Veg, Theni",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nalachitra Restaurant (Pure Veg) | Theni Highway",
    description:
      "4.9★ Google-rated Pure Veg South Indian restaurant at Meenakshipuram Vilakku, NH 183, Theni.",
    images: ["/images/banana-leaf-meal.webp"],
  },
  icons: {
    icon: "/images/logo.webp",
    apple: "/images/logo.webp",
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Nalachitra Restaurant (Pure Veg)",
  alternateName: "நளசித்ரா உணவகம் (சைவம்)",
  description:
    "Pure vegetarian South Indian restaurant on NH 183 Dindigul to Theni National Highway offering traditional banana-leaf meals, South Indian breakfast (oothappam), authentic tea, outdoor seating, live music, and parcel/catering orders.",
  image: [
    `${SITE_URL}/images/hero-exterior.webp`,
    `${SITE_URL}/images/banana-leaf-meal.webp`,
    `${SITE_URL}/images/logo.webp`,
  ],
  url: SITE_URL,
  telephone: "+918438438284",
  servesCuisine: ["South Indian", "Vegetarian", "Pure Veg"],
  priceRange: "₹1–200",
  acceptsReservations: "True",
  hasMap: MAPS_URL,
  sameAs: ["https://www.instagram.com/nalachitra_restaurant/"],
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Door No 175/33/3, NH 183, Dindigul to Theni National Highways Road, Meenakshipuram, Vilakku, Lakshmipuram",
    addressLocality: "Theni",
    addressRegion: "TN",
    postalCode: "625523",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "06:00",
      closes: "23:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "278",
    bestRating: "5",
    worstRating: "1",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${caveat.variable} ${notoTamil.variable}`}
    >
      <body className="min-h-screen bg-[#FCF8EE] text-[#24140B] antialiased selection:bg-[#164B23] selection:text-[#FCF8EE]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#164B23] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-[#FCF8EE] focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
