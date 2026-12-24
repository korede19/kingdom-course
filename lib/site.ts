/** Facts about the site and the people behind it, used by metadata, structured data and redirects. */
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://keynoteconcert.net").replace(/\/$/, "");

export const DAVID = {
  name: "David Dixon",
  alternateNames: ["Dave Dixon", "The SingInspirationalist"],
  jobTitle: "Keynote speaker, singer, songwriter and author",
  /** Only profiles that appear consistently on both of the old sites. */
  sameAs: ["https://www.youtube.com/@DavidDixon7", "https://www.facebook.com/davedixonentertainment"],
};

/** The free online course lives in its own app on a subdomain. */
export const ACADEMY_URL = (process.env.NEXT_PUBLIC_ACADEMY_URL || "https://academy.keynoteconcert.net").replace(/\/$/, "");

export const academy = (path = "") => `${ACADEMY_URL}${path}`;

/** Shown on the site and used for tap-to-call links. */
export const PHONE = { display: "+1 (714) 356-0202", tel: "+17143560202" };

export const ORG = { name: "David Dixon", alternateName: "The SingInspirationalist" };

export const ids = {
  org: `${APP_URL}/#organization`,
  website: `${APP_URL}/#website`,
  person: `${APP_URL}/about#person`,
};

export const absolute = (path: string) => `${APP_URL}${path.startsWith("/") ? path : `/${path}`}`;
