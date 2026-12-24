import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "David Dixon · Keynote Concert",
    short_name: "David Dixon",
    description: "Keynote speaker, singer and author. Book David for your event.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf7ef",
    theme_color: "#123b36",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
  };
}
