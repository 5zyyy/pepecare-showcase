import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
import { Comic_Neue, Bungee, Permanent_Marker } from "next/font/google";
import Footer from "@/components/Footer";
import "./globals.css";

const comicNeue = Comic_Neue({
  weight: ['300', '400', '700'],
  subsets: ["latin"],
  variable: "--font-comic",
});

const bungee = Bungee({
  weight: '400',
  subsets: ["latin"],
  variable: "--font-bungee",
});

const permanentMarker = Permanent_Marker({
  weight: '400',
  subsets: ["latin"],
  variable: "--font-marker",
});

export const metadata: Metadata = {
  title: "PEPECARE - We're Here to Listen",
  description: "The AI therapist that understands when you YOLO'd your rent money into a meme coin. No judgment, just support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="color-scheme" content="light" />
      </head>
      <body
        className={`${comicNeue.variable} ${bungee.variable} ${permanentMarker.variable} antialiased`}
      >
        {children}
        <Footer />
        <Analytics/>
      </body>
    </html>
  );
}
