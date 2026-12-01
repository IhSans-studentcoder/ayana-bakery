import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: `${siteConfig.name} - ${siteConfig.brandTag}`,
  description: siteConfig.description,
  keywords: [
    "Ayana Bakery",
    "Roti Homemade Bekasi",
    "Bakery Bojong Rawalumbu",
    "Roti Lembut Bekasi",
    "Croissant Renyah",
    "Milk Bun",
    "Bolen Pisang",
    "Titip Jual Roti Kantin Sekolah",
    "Pesan Roti WhatsApp Bekasi",
    "Snack Box Rumahan",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "https://ayanabakery.com",
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/hero-showcase.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} Roti & Pastry Rumahan`,
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-surface font-sans text-on-surface antialiased">
        <Navbar />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
