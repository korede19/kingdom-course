import type { NextConfig } from "next";

/**
 * Old WordPress URLs from David's two previous sites, redirected permanently (301) so the
 * search ranking they earned carries over to the new pages.
 */
const nextConfig: NextConfig = {
  async redirects() {
    return [
      // thesinginspirationalist.com
      { source: "/albums-2", destination: "/music", permanent: true },
      { source: "/albums", destination: "/music", permanent: true },
      { source: "/about-me", destination: "/about", permanent: true },
      { source: "/calender", destination: "/contact", permanent: true },
      { source: "/calendar", destination: "/contact", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/argument", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
