import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SERVICE_AREA_TOWNS, COMPANY_NAME, COMPANY_TAGLINE, COMPANY_PHONE, COMPANY_FOUNDED } from "@/lib/constants";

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

// metadataBase is required for OG/Twitter image URLs to resolve correctly.
// Replace with the real production URL before deploying.
export const metadata: Metadata = {
  metadataBase: new URL("https://ironcladhvac.com"),
  title: `${COMPANY_NAME} | Emergency HVAC Repair — Greater Boston`,
  description:
    "Ironclad Heating & Air provides emergency HVAC repair across Greater Boston. Licensed, insured, family-owned since 2009. Mon–Sat, 7 AM–7 PM.",
  openGraph: {
    title: `${COMPANY_NAME} | Emergency HVAC Repair`,
    description:
      "Emergency HVAC repair across Greater Boston. Licensed, insured, and on-site fast.",
    type: "website",
    locale: "en_US",
    siteName: COMPANY_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_NAME} | Emergency HVAC Repair`,
    description:
      "Emergency HVAC repair across Greater Boston. Licensed, insured, and on-site fast.",
  },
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
