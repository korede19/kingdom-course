import type { MetadataRoute } from "next";

/** Bump when the page content meaningfully changes, not on every request. */
const LAST_UPDATED = new Date("2026-12-05");

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://kingdomcultureacademy.com").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: APP_URL, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: `${APP_URL}/free-course`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${APP_URL}/about`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${APP_URL}/music`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${APP_URL}/past-events`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${APP_URL}/support`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.6 },
    { url: `${APP_URL}/speaker-sheet`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.4 },
    { url: `${APP_URL}/contact`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${APP_URL}/keynote-concert`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${APP_URL}/prelude-to-success`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${APP_URL}/custom-songs`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${APP_URL}/terms`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${APP_URL}/privacy`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.3 },
  ];
}
