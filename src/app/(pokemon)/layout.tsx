import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { MinimalistNavBar } from "@/components/MinimalistNavBar";
import { Footer } from "@/components/icons/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pokedex-hazel-rho.vercel.app"),
  title: {
    default: "Pokémon Pokédex – Explore Pokémon",
    template: "%s | Pokémon Pokédex",
  },
  description:
    "Explore detailed Pokémon information, including stats, abilities, types, and evolution data.",
  applicationName: "Pokédex",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Pokédex",
  },
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-4473705584655553"></meta>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4473705584655553" crossOrigin="anonymous"></script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <MinimalistNavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
