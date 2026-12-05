import type { Metadata } from "next";

const SHARE_IMAGE = {
  url: "/og/david",
  width: 1200,
  height: 630,
  alt: "David Dixon, The SingInspirationalist: keynote speaker, singer and author",
};

/**
 * Metadata shared by David's pages: canonical address plus a share preview that shows his name.
 * (Page-level openGraph replaces the site-wide one, so the image has to be named here.)
 */
export function davidPage({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, title, description, url: path, images: [SHARE_IMAGE] },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}
