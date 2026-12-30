import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BUSINESS_INFO } from "@/lib/constants";
import { SiteShell } from "@/components/SiteShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

function getSafeSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    try {
      return new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    } catch {
      // Fallback below
    }
  }
  return new URL("https://mahima-holidayz.vercel.app");
}

export const metadata: Metadata = {
  metadataBase: getSafeSiteUrl(),
  title: {
    default: "MAHIMA HOLIDAYZ | Domestic & International Travel Agency in Tirunelveli",
    template: "%s | MAHIMA HOLIDAYZ",
  },
  description:
    "Explore the world with MAHIMA HOLIDAYZ, Tirunelveli. Direct supplier with best price and best service for the past 17 years: domestic & international tour packages, Honeymoon Trips, Family Tour Packages, School and College Tour Packages, Corporate Tours, flight bookings & visa assistance.",
  keywords: [
    "MAHIMA HOLIDAYZ",
    "travel agency Tirunelveli",
    "Palayamkottai tour operator",
    "domestic tour packages",
    "international tour packages",
    "Honeymoon Trips",
    "Family Tour Packages",
    "School and College Tour Packages",
    "Corporate Tours",
    "Shimla Manali honeymoon package",
    "Dubai Shopping Festival tour",
    "Delhi Agra Kashmir group tour",
    "Malaysia tour package",
    "Europe group holiday 2026-27",
    "visa assistance Tirunelveli",
    "flight ticket booking",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_INFO.name,
    title: "MAHIMA HOLIDAYZ | Explore The World With Us",
    description:
      "Direct supplier with best price and best service for the past 17 years: domestic & international tour packages, Honeymoon Trips, Family Tour Packages, School and College Tour Packages & Corporate Tours from Tirunelveli. FOUNDER: V. Balaji Venkatraman.",
    images: [
      {
        url: "/images/destinations/paris.jpg",
        width: 1200,
        height: 675,
        alt: "MAHIMA HOLIDAYZ — Explore The World",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MAHIMA HOLIDAYZ | Domestic & International Travel Agency",
    description:
      "Discover beautiful destinations, unforgettable experiences & memorable journeys with MAHIMA HOLIDAYZ.",
    images: ["/images/destinations/paris.jpg"],
  },
  icons: {
    icon: BUSINESS_INFO.logoPath,
    apple: BUSINESS_INFO.logoPath,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1f44",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${playfair.variable}`}
    >
      <body className="font-sans antialiased bg-white text-slate-900 selection:bg-navy-900 selection:text-white">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
