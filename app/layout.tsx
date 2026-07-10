import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SERVICE_AREA_TOWNS, COMPANY_NAME, COMPANY_TAGLINE, COMPANY_PHONE, COMPANY_FOUNDED } from "@/lib/constants";

const SITE_URL = "https://hvac-prototype-website-final.vercel.app";
const META_TITLE = "Ironclad Heating & Air | Emergency HVAC Repair, Greater Boston";
const META_DESCRIPTION =
  "Emergency HVAC repair across Greater Boston. Licensed, insured, and family-owned since 2009. Live phone dispatch, fast on-site arrival, no voicemail ever.";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});
import "./globals.css";

// metadataBase is required for OG/Twitter image URLs (including the file-convention
// opengraph-image/twitter-image routes) to resolve to absolute URLs.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: META_TITLE,
  description: META_DESCRIPTION,
  keywords: [
    "emergency HVAC repair",
    "AC repair",
    "furnace repair",
    "HVAC repair Greater Boston",
    ...SERVICE_AREA_TOWNS.map((town) => `${town} HVAC repair`),
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: SITE_URL,
    siteName: COMPANY_NAME,
    images: ["/opengraph-image"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: ["/twitter-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0F2D4C",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY_NAME,
  description: COMPANY_TAGLINE,
  telephone: COMPANY_PHONE,
  openingHours: "Mo-Sa 07:00-19:00",
  areaServed: SERVICE_AREA_TOWNS.map((town) => ({
    "@type": "City",
    name: town,
    containedInPlace: {
      "@type": "State",
      name: "Massachusetts",
    },
  })),
  priceRange: "$$",
  foundingDate: String(COMPANY_FOUNDED),
  knowsAbout: [
    "HVAC repair",
    "Air conditioning repair",
    "Furnace repair",
    "Emergency HVAC service",
    "Heating repair",
  ],
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${ibmPlexSans.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
