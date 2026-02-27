import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gohpainting.com"),
  title: {
    default: "GOHpainting - Professional Painting Services in Raleigh, NC",
    template: "%s | GOHpainting - Professional Painting Services in Raleigh, NC",
  },
  description:
    "GOHpainting offers professional residential and commercial painting services in Raleigh, NC. Family-owned business with years of experience in interior and exterior painting.",
  keywords: [
    "painting services",
    "house painting",
    "commercial painting",
    "interior painting",
    "exterior painting",
    "Raleigh NC",
    "professional painters",
    "residential painting",
    "home painting",
    "business painting",
  ],
  authors: [{ name: "GOHpainting" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gohpainting.com",
    siteName: "GOHpainting",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://gohpainting.com" },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "GOHpainting",
  description:
    "Professional residential and commercial painting services in Raleigh, NC. Family-owned business with years of experience.",
  url: "https://gohpainting.com",
  telephone: "(919) 555-0123",
  email: "contact@gohpainting.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Raleigh",
    addressRegion: "NC",
  },
  areaServed: "Raleigh, NC",
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className={`${plusJakarta.variable} font-sans antialiased`}>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
