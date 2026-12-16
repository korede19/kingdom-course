/** Facts about the site and the people behind it, used by metadata, structured data and redirects. */
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://kingdomcultureacademy.com").replace(/\/$/, "");

export const DAVID = {
  name: "David Dixon",
  alternateNames: ["Dave Dixon", "The SingInspirationalist"],
  jobTitle: "Keynote speaker, singer, songwriter and author",
  /** Only profiles that appear consistently on both of the old sites. */
  sameAs: ["https://www.youtube.com/@DavidDixon7", "https://www.facebook.com/davedixonentertainment"],
};

/** Shown on the site and used for tap-to-call links. */
export const PHONE = { display: "+1 (714) 356-0202", tel: "+17143560202" };

export const ORG = { name: "Kingdom Culture Academy", alternateName: "KCA" };

export const ids = {
  org: `${APP_URL}/#organization`,
  website: `${APP_URL}/#website`,
  person: `${APP_URL}/about#person`,
};

export const absolute = (path: string) => `${APP_URL}${path.startsWith("/") ? path : `/${path}`}`;
