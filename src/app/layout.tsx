import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Oswald } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SideNav from "@/components/SideNav";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "BOMBAY TYRES | Premium Tyres & Car Modification — Mandi, Himachal Pradesh",
  description:
    "Bombay Tyres Service — Since 1989. Authorized Yokohama Dealer in Mandi, HP. Premium tyres, alloy wheels, wheel alignment, Jimny & Thar modification, SUV customization, off-road builds. 4.6★ Google rating, 381+ reviews.",
  keywords: [
    "Bombay Tyres Service", "Yokohama dealer Mandi", "tyres Mandi Himachal Pradesh",
    "car modification Himachal", "alloy wheels Mandi", "wheel alignment Mandi",
    "SUV customization Himachal Pradesh", "off-road builds India", "Thar modification",
    "Jimny modification", "Bolero customization", "BTS Customs", "Yokohama Club Network",
    "best tyre shop Mandi", "car modification Punjab", "4x4 customization India",
  ],
  openGraph: {
    title: "BOMBAY TYRES | Premium Tyres & Car Modification — Mandi, HP",
    description: "Since 1989. Authorized Yokohama Dealer. Premium tyres, alloy wheels, car modification & SUV customization in Mandi, HP. 4.6★ rated.",
    url: "https://www.bombaytyres.com", siteName: "Bombay Tyres Service", locale: "en_IN", type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BOMBAY TYRES | Premium Tyres & Car Modification",
    description: "Since 1989. Authorized Yokohama Dealer. Mandi, Himachal Pradesh.",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  alternates: { canonical: "https://www.bombaytyres.com" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="theme-color" content="#0a0a0a" />
        <meta name="geo.region" content="IN-HP" />
        <meta name="geo.placename" content="Mandi" />
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoRepair",
              name: "Bombay Tyres Service",
              alternateName: "Yokohama Club Network - Bombay Tyres Service",
              description: "Premium tyre dealer and car modification studio in Mandi, Himachal Pradesh since 1989.",
              url: "https://www.bombaytyres.com",
              telephone: "+918657711418",
              foundingDate: "1989",
              address: { "@type": "PostalAddress", streetAddress: "NH-21, Mangvayin Road, Phul Ghrat", addressLocality: "Mandi", addressRegion: "Himachal Pradesh", postalCode: "175001", addressCountry: "IN" },
              geo: { "@type": "GeoCoordinates", latitude: "31.7084", longitude: "76.9314" },
              aggregateRating: { "@type": "AggregateRating", ratingValue: "4.6", reviewCount: "381", bestRating: "5" },
              openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "09:00", closes: "20:00" },
              priceRange: "$$",
              sameAs: ["https://www.instagram.com/bombay_tyres_mandi_hp/", "https://www.youtube.com/@Bombay.Tyres.Customs", "https://linktr.ee/the.bombay.tyres.customs", "https://stores.yokohama-india.com"],
              paymentAccepted: "Cash, Credit Card, Debit Card, Google Pay, NFC Mobile Payments",
            }),
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${oswald.variable} antialiased bg-[#0a0a0a] text-[#fcdcd3] font-[family-name:var(--font-geist-sans)] selection:bg-[#ff571a] selection:text-white`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <SideNav />
      </body>
    </html>
  );
}
