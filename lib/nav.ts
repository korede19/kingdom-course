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
  { href: "/free-course", label: "Free Online Course", hint: "Ten lessons on living Kingdom culture, with a certificate" },
  { href: "/support", label: "Give", hint: "The music and course are free. Your gift keeps them coming" },
  { href: "/contact", label: "Book David", hint: "Invite David to speak or sing at your event" },
];

/** Footer links: the main pages plus David’s three services, so every page is two clicks from anywhere. */
export const FOOTER_ITEMS: NavItem[] = [
  ...NAV_ITEMS,
  { href: "/prelude-to-success", label: "A Prelude to Success", hint: "His signature stage show" },
  { href: "/custom-songs", label: "Custom Songs", hint: "An original song that tells your story" },
];

export const SIGN_IN = { href: "/login", label: "Student sign in", hint: "Already taking the course? Continue here" };
export const CREATE_ACCOUNT = {
  href: "/login?mode=register",
  label: "Create an account",
  hint: "Start the free course today",
};

export type MegaLink = { href: string; label: string; hint: string };
export type MegaGroup = {
  id: "course" | "david" | "book";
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
 * the free course. David's groups lead, because the home page is his; on the course pages the
 * header moves the course group to the front (see MegaNav). The phone menu keeps the flat NAV_ITEMS list instead (less to scan on a small screen).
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
      { href: "/support", label: "Give", hint: "Keep the music and the course free for everyone" },
    ],
  },
  {
    id: "course",
    label: "The Course",
    href: "/free-course",
    match: ["/free-course"],
    blurb: "A free online course on living the culture of heaven, right where you are.",
    links: [
      { href: "/free-course", label: "Course overview", hint: "What the course is and who it is for" },
      { href: "/free-course#journey", label: "What you will learn", hint: "The ten lessons, one at a time" },
      { href: "/free-course#method", label: "How it works", hint: "Read, reflect, take a short quiz, earn your badge" },
      { href: "/keynote-concert#more", label: "Books and Kingdom Passport", hint: "Go further, from David's Keynote Concert page" },
    ],
    cta: { href: "/login?mode=register", label: "Create a free account" },
    footnote: { href: "/login", lead: "Already a student?", label: "Sign in" },
  },
];

/**
 * David's section is the front page ("/") and the pages below. There the header shows his name
 * and "Book David" is the main button. Everything else (the free course) shows the Academy logo
 * and "Create an account" instead.
 */
export const DAVID_SECTION_PREFIXES = [
  "/about",
  "/music",
  "/past-events",
  "/support",
  "/contact",
  "/keynote-concert",
  "/prelude-to-success",
  "/custom-songs",
];
