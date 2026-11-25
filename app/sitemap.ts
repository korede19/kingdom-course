import type { MetadataRoute } from "next";

/** Bump when the page content meaningfully changes, not on every request. */
const LAST_UPDATED = new Date("2026-11-25");

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://kingdomcultureacademy.com").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: APP_URL, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: `${APP_URL}/login`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${APP_URL}/terms`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${APP_URL}/privacy`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.3 },
  ];
}
