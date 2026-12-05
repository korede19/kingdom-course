import type { Metadata } from "next";
import { Hanken_Grotesk, Figtree, Spectral, Unbounded } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
});

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-spectral",
  // Used only inside the course app: don't preload it on the public marketing pages.
  preload: false,
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hanken",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-unbounded",
  // Used only inside the course app: don't preload it on the public marketing pages.
  preload: false,
});

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://kingdomcultureacademy.com").replace(/\/$/, "");

const SITE_DESCRIPTION =
  "Kingdom Culture Academy: a ten-lesson course that gives you the tools to live the culture of heaven on earth.";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: "Kingdom Culture Academy",
  description: SITE_DESCRIPTION,
  applicationName: "Kingdom Culture Academy",
  category: "education",
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  openGraph: {
    title: "Kingdom Culture Academy",
    description: SITE_DESCRIPTION,
    url: APP_URL,
    siteName: "Kingdom Culture Academy",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kingdom Culture Academy",
    description: SITE_DESCRIPTION,
  },
};

export const viewport = {
  themeColor: "#123b36",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${spectral.variable} ${unbounded.variable} ${hanken.variable}`}>
      <body>{children}</body>
    </html>
  );
}
