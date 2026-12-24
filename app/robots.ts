import type { MetadataRoute } from "next";

import { APP_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/about", "/music", "/past-events", "/contact", "/keynote-concert", "/prelude-to-success", "/custom-songs", "/terms", "/privacy"],
      disallow: ["/admin", "/api"],
    },
    sitemap: `${APP_URL}/sitemap.xml`,
  };
}
