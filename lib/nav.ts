/**
 * The one source of truth for site navigation, used by every header, the phone menu and
 * the footers. Labels are deliberately plain words ("Music", not "Discography") so a
 * first-time visitor of any age can tell what each link does without clicking it.
 */
export type NavItem = { href: string; label: string; hint: string };

export const NAV_ITEMS: NavItem[] = [
  { href: "/keynote-concert", label: "Keynote Concert", hint: "A talk and a concert in one, shaped around your audience" },
  { href: "/music", label: "Music", hint: "Nine albums to download at no cost" },
  { href: "/about", label: "About David", hint: "His story, his message and how he serves" },
  { href: "/past-events", label: "Past Events", hint: "Who David has performed for, and what they say" },
  { href: "/support", label: "Give", hint: "The music is free. Your gift keeps it coming" },
  { href: "/contact", label: "Book David", hint: "Invite David to speak or sing at your event" },
];

/** Footer links: the main pages plus David’s three services, so every page is two clicks from anywhere. */
export const FOOTER_ITEMS: NavItem[] = [
  ...NAV_ITEMS,
  { href: "/prelude-to-success", label: "A Prelude to Success", hint: "His signature stage show" },
  { href: "/custom-songs", label: "Custom Songs", hint: "An original song that tells your story" },
];

export type MegaLink = { href: string; label: string; hint: string };
export type MegaGroup = {
  id: "david" | "book";
  /** Short name shown in the header. */
  label: string;
  /** Where the label itself goes when clicked. */
  href: string;
  /** Pages that make this group "current" in the header. */
  match: string[];
  blurb: string;
  links: MegaLink[];
  cta?: { href: string; label: string };
  footnote?: { href: string; label: string; lead: string };
};

/**
 * Desktop mega menu. Grouped by what a visitor wants to do: hire David, get to know him, or take
 * the music. The phone menu keeps the flat NAV_ITEMS list instead (less to scan on a small screen).
 */
export const MEGA_GROUPS: MegaGroup[] = [
  {
    id: "book",
    label: "Speaking & Songs",
    href: "/contact",
    match: ["/contact", "/keynote-concert", "/prelude-to-success", "/custom-songs"],
    blurb: "Bring David to your conference, church or celebration.",
    links: [
      {
        href: "/keynote-concert",
        label: "Keynote Concert",
        hint: "A talk and a concert in one, shaped around your audience",
      },
      {
        href: "/prelude-to-success",
        label: "A Prelude to Success",
        hint: "His signature stage show for conferences, galas and churches",
      },
      {
        href: "/custom-songs",
        label: "A custom song",
        hint: "An original song that tells your story",
      },
    ],
    cta: { href: "/contact", label: "Request a booking" },
    footnote: { href: "/contact", lead: "We reply within two working days.", label: "Tell us about your event" },
  },
  {
    id: "david",
    label: "David Dixon",
    href: "/about",
    match: ["/about", "/music", "/past-events", "/support"],
    blurb: "Singer, speaker and author. Get to know him, listen to his music and see where he has performed.",
    links: [
      { href: "/about", label: "About David", hint: "His story, his message and how he serves" },
      { href: "/music", label: "Music", hint: "Nine albums to download at no cost" },
      { href: "/past-events", label: "Past Events", hint: "Who David has performed for, and what they say" },
      { href: "/support", label: "Give", hint: "Keep the music free for everyone" },
    ],
  },
];
