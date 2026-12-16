import { ALBUMS } from "@/lib/music";
import { APP_URL, DAVID, ORG, PHONE, absolute, ids } from "@/lib/site";

/** Small builders for schema.org JSON-LD, so every page describes the same people the same way. */

export function personNode() {
  return {
    "@type": "Person",
    "@id": ids.person,
    name: DAVID.name,
    alternateName: DAVID.alternateNames,
    jobTitle: DAVID.jobTitle,
    telephone: PHONE.display,
    url: absolute("/about"),
    alumniOf: { "@type": "CollegeOrUniversity", name: "Azusa Pacific University" },
    knowsAbout: [
      "Keynote speaking",
      "Motivational speaking",
      "Singing and songwriting",
      "Custom songs",
      "Conflict resolution",
    ],
    worksFor: { "@id": ids.org },
    sameAs: DAVID.sameAs,
  };
}

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ids.org,
    name: ORG.name,
    alternateName: ORG.alternateName,
    url: APP_URL,
    logo: absolute("/icon.svg"),
    founder: { "@id": ids.person },
  };
}

export function breadcrumbNode(crumbs: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absolute(c.path),
    })),
  };
}

export function faqNode(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

/** A bookable service offered by David. No prices: every event is quoted individually. */
export function serviceNode({ name, description, path, serviceType }: { name: string; description: string; path: string; serviceType: string }) {
  return {
    "@type": "Service",
    "@id": `${absolute(path)}#service`,
    name,
    description,
    serviceType,
    url: absolute(path),
    provider: { "@id": ids.person },
  };
}

export function musicNode() {
  return {
    "@type": "MusicGroup",
    "@id": `${absolute("/music")}#music`,
    name: `${DAVID.name} (The SingInspirationalist)`,
    url: absolute("/music"),
    founder: { "@id": ids.person },
    sameAs: DAVID.sameAs,
    album: ALBUMS.map((a) => ({
      "@type": "MusicAlbum",
      name: a.title,
      image: absolute(a.cover),
      byArtist: { "@id": ids.person },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", url: a.downloadUrl, availability: "https://schema.org/InStock" },
    })),
  };
}

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
