import type { NextConfig } from "next";

// Redirects switch on only once the Academy is live and this variable is set on the service.
const ACADEMY_URL = (process.env.NEXT_PUBLIC_ACADEMY_URL || "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  // The course moved to its own site. Temporary (307) on purpose: browsers cache permanent redirects hard.
  async redirects() {
    if (!ACADEMY_URL) return [];
    return [
      { source: "/free-course", destination: ACADEMY_URL, permanent: false },
      { source: "/login", destination: `${ACADEMY_URL}/login`, permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
