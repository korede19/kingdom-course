import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted (from the @fontsource packages) instead of fetched from Google at build time: the
// Google download failed intermittently on the host's build server and stopped deploys.
// (next/font needs plain string literals here, so no template strings or loops.)
const figtree = localFont({
  src: "../node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2",
  weight: "300 900",
  variable: "--font-figtree",
  display: "swap",
});

const hanken = localFont({
  src: "../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-hanken",
  display: "swap",
});

const unbounded = localFont({
  src: "../node_modules/@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2",
  weight: "200 900",
  variable: "--font-unbounded",
  display: "swap",
  // Used only inside the course app: don't preload it on the public marketing pages.
  preload: false,
});

const spectral = localFont({
  src: [
    { path: "../node_modules/@fontsource/spectral/files/spectral-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../node_modules/@fontsource/spectral/files/spectral-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../node_modules/@fontsource/spectral/files/spectral-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../node_modules/@fontsource/spectral/files/spectral-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "../node_modules/@fontsource/spectral/files/spectral-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../node_modules/@fontsource/spectral/files/spectral-latin-600-italic.woff2", weight: "600", style: "italic" },
    { path: "../node_modules/@fontsource/spectral/files/spectral-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../node_modules/@fontsource/spectral/files/spectral-latin-700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-spectral",
  display: "swap",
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
