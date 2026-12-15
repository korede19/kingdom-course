import type { Metadata } from "next";
import Script from "next/script";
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

// Variable font: no explicit weights, so one font request covers every weight.
const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  // Used only inside the course app: don't preload it on the public marketing pages.
  preload: false,
});

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://kingdomcultureacademy.com").replace(/\/$/, "");

const SITE_DESCRIPTION =
  "Kingdom Culture Academy: a ten-lesson course that gives you the tools to live the culture of heaven on earth.";

/** Privacy-friendly analytics (no cookies). Off until NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set. */
const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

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
      <body>
        {children}
        {PLAUSIBLE_DOMAIN ? (
          <Script
            defer
            data-domain={PLAUSIBLE_DOMAIN}
            src={process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js"}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
