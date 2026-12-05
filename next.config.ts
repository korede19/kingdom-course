import type { NextConfig } from "next";

/**
 * Old WordPress URLs from David's two previous sites, redirected permanently (301) so the
 * search ranking they earned carries over to the new pages.
 */
const nextConfig: NextConfig = {
  async redirects() {
    return [
      // www → apex (one canonical host)
      { source: "/:path*", has: [{ type: "host", value: "www.thesinginspirationalist.com" }], destination: "https://thesinginspirationalist.com/:path*", permanent: true },
      // thesinginspirationalist.com
      { source: "/albums-2", destination: "/music", permanent: true },
      { source: "/albums", destination: "/music", permanent: true },
      { source: "/about-me", destination: "/about", permanent: true },
      { source: "/calender", destination: "/contact", permanent: true },
      { source: "/calendar", destination: "/contact", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/argument", destination: "/about", permanent: true },
      // keynoteconcert.net (only when that domain points at this app)
      { source: "/", has: [{ type: "host", value: "(www\\.)?keynoteconcert\\.net" }], destination: "https://thesinginspirationalist.com/keynote-concert", permanent: true },
      { source: "/happy-clients", has: [{ type: "host", value: "(www\\.)?keynoteconcert\\.net" }], destination: "https://thesinginspirationalist.com/past-events", permanent: true },
      { source: "/bonuses-and-perks", has: [{ type: "host", value: "(www\\.)?keynoteconcert\\.net" }], destination: "https://thesinginspirationalist.com/keynote-concert", permanent: true },
      { source: "/:path*", has: [{ type: "host", value: "(www\\.)?keynoteconcert\\.net" }], destination: "https://thesinginspirationalist.com/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
