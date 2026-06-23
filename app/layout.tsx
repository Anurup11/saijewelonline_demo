import type { Metadata } from "next";
import { Cormorant_Garamond, Cormorant_SC, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cormorantSC = Cormorant_SC({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-cormorant-sc",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shree Sai Jewellers — Where Devotion Meets Craftsmanship",
  description:
    "India's trusted destination for 22K Hallmarked Gold, 925 Silver, Diamond, and exclusive Brahma Kumaris spiritual jewellery. Based in Abu Road, Rajasthan.",
  keywords:
    "Brahma Kumaris jewellery, 22K gold, hallmarked gold, spiritual jewellery, Abu Road, Rajasthan, silver jewellery",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${cormorantSC.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
