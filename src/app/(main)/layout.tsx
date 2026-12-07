import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { NavBar } from "@/components/NavBar";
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
    default: "Pokédex – Explore the Pokémon World",
    template: "%s | Pokédex",
  },
  description:
    "Discover Pokémon, explore their abilities, learn about their types, and dive into the world of Pokémon.",
  applicationName: "Pokédex",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Pokédex",
    title: "Pokédex – Explore the Pokémon World",
    description:
      "Discover Pokémon, explore their abilities, learn about their types, and dive into the world of Pokémon.",
  },
  twitter: {
    card: "summary",
    title: "Pokédex – Explore the Pokémon World",
    description:
      "Discover Pokémon, explore their abilities, learn about their types, and dive into the world of Pokémon.",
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
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
