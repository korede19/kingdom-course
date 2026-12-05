import type { BOOKING_INTERESTS } from "@/lib/booking";

export type Faq = { q: string; a: string };
export type Group = { title: string; items: string[] };
export type Story = { title: string; text: string };

export type ServiceContent = {
  slug: "keynote-concert" | "prelude-to-success" | "custom-songs";
  name: string;
  /** Pre-selects this choice on the booking form. */
  interest: (typeof BOOKING_INTERESTS)[number];
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  kicker: string;
  h1a: string;
  h1b: string;
  lede: string;
  introHeading: string;
  intro: string[];
  facts: { label: string; text: string }[];
  groups?: { eyebrow: string; heading: string; items: Group[] };
  stories?: { eyebrow: string; heading: string; items: Story[] };
  steps: { title: string; text: string }[];
  faq: Faq[];
};

const QUOTE_NOTE =
  "Every event is different, so there is no fixed price list. Tell us about your event and we will send a custom quote.";

/** Copy for the three service pages. Everything here comes from David's two original websites. */
export const SERVICES: ServiceContent[] = [
  {
    slug: "keynote-concert",
    name: "Keynote Concert",
    interest: "Keynote Concert",
    metaTitle: "Keynote Concert: Keynote Speaker & Singer | David Dixon",
    metaDescription:
      "A keynote talk and a live concert in one. David Dixon blends music, stories and motivational content, shaped around your audience. Request a quote.",
    serviceType: "Keynote speaking and live concert",
    kicker: "Keynote Concert",
    h1a: "A keynote and a concert,",
    h1b: "in one unforgettable program.",
    lede: "David Dixon combines a keynote talk with live music: the best balance of creative music, inspirational stories and motivational content, shaped around your audience.",
    introHeading: "A talk your people will feel, not only hear",
    intro: [
      "A Keynote Concert is a keynote presentation woven together with live music. Stories carry the message, songs make it stick, and the practical takeaways are built around the people in the room.",
      "Before every event, David learns about your audience: who they are, what your goals and objectives are, and what you want them to walk away with. The program is then tailored to fit, so no two Keynote Concerts are the same.",
      "It suits company conferences and team events, gatherings of entrepreneurs, galas, churches and ministries.",
    ],
    facts: [
      { label: "Audiences", text: "Conferences, corporate events, entrepreneur groups, galas, churches and ministries." },
      { label: "Format", text: "A keynote talk with live music, built around your goals." },
      { label: "Price", text: "Quoted for each event. There is no standard price list." },
    ],
    groups: {
      eyebrow: "Topics",
      heading: "Choose a theme, or ask for your own",
      items: [
        {
          title: "For your company’s conference",
          items: ["Company culture", "Moving up the ladder of leadership", "Team building"],
        },
        {
          title: "For entrepreneurs",
          items: [
            "Well done, thou good and faithful entrepreneur",
            "The Seven Spheres of Wealth",
            "Learn the real purpose of money",
          ],
        },
        {
          title: "For personal development",
          items: [
            "Let’s make the rest of our lives the best of our lives",
            "Know your purpose",
            "Become the CEO of your life",
            "A Prelude to Success",
            "Happily ever after: argument resolution",
          ],
        },
      ],
    },
    stories: {
      eyebrow: "Extras",
      heading: "Make it a bigger moment",
      items: [
        { title: "A private VIP concert", text: "An intimate concert for your guests of honour, when David is on location." },
        { title: "A breakout workshop", text: "A smaller session on the topic you choose, to go deeper with your team." },
        { title: "David as your emcee", text: "A warm, experienced host to guide the day or the evening." },
        {
          title: "A grand finale",
          text: "Close the event with singing waiters or a Broadway dinner show.",
        },
      ],
    },
    steps: [
      { title: "Tell us about your event", text: "Share the date, audience, location and what you hope people take away." },
      { title: "David learns your audience", text: "He talks through your demographics, goals and objectives." },
      { title: "Receive a custom proposal", text: "A program and quote shaped around your event." },
      { title: "Enjoy the Keynote Concert", text: "Your people laugh, reflect and sing along." },
    ],
    faq: [
      {
        q: "What is a Keynote Concert?",
        a: "A Keynote Concert is a keynote talk combined with live music. David balances creative music, inspirational stories and motivational content, and tailors the program to your audience and goals.",
      },
      {
        q: "Who is a Keynote Concert for?",
        a: "Company conferences and team events, gatherings of entrepreneurs, galas, churches and ministries. If you are planning an event and want people to be both inspired and entertained, it is a good fit.",
      },
      {
        q: "Can the program be customised?",
        a: "Yes. Before the event David discusses your audience, goals and objectives, and chooses topics and songs to match. He can also cover topics for companies, entrepreneurs or personal development.",
      },
      {
        q: "Can David lead a workshop or host the event as well?",
        a: "Yes. When David is on location he can also run a breakout workshop, act as your emcee, or give a private VIP concert. Ask about these extras when you request a quote.",
      },
      { q: "How much does a Keynote Concert cost?", a: QUOTE_NOTE },
      {
        q: "How do I book David?",
        a: "Use the booking form to tell us about your event: your name, organisation, type of event, number of participants and location. We will reply to talk through the details.",
      },
    ],
  },
  {
    slug: "prelude-to-success",
    name: "A Prelude to Success",
    interest: "A Prelude to Success",
    metaTitle: "A Prelude to Success: Signature Stage Show | David Dixon",
    metaDescription:
      "A Prelude to Success is David Dixon’s signature stage show: edutainment that brings historical and Broadway characters to life. Request it for your event.",
    serviceType: "Stage show and live performance",
    kicker: "Signature stage show",
    h1a: "A Prelude to Success:",
    h1b: "edutainment on stage.",
    lede: "David’s signature performance blends education and entertainment, which he calls edutainment, bringing historical and Broadway characters to life.",
    introHeading: "Teaching through performance",
    intro: [
      "“Edutainment” is David’s word for teaching through performance. In A Prelude to Success he steps into the roles of historical and Broadway characters, using song and story to make big ideas memorable.",
      "It works well to open a conference, a gala or a church gathering, and to set a tone of purpose and possibility for what comes next.",
      "A Prelude to Success is also one of the themes David brings to his Keynote Concerts. If you would like both, ask about combining them.",
    ],
    facts: [
      { label: "Audiences", text: "Conferences, galas, churches and ministries, and corporate events." },
      { label: "Format", text: "A stage show of song, story and character." },
      { label: "Price", text: "Quoted for each event. There is no standard price list." },
    ],
    steps: [
      { title: "Tell us about your event", text: "Share the date, audience, location and the tone you want to set." },
      { title: "We shape the show to fit", text: "David adapts the performance to your occasion." },
      { title: "Receive a custom proposal", text: "Clear details and a quote for your event." },
    ],
    faq: [
      {
        q: "What is A Prelude to Success?",
        a: "It is David Dixon’s signature stage show. He blends education and entertainment, which he calls edutainment, bringing historical and Broadway characters to life.",
      },
      {
        q: "What does edutainment mean?",
        a: "Edutainment means teaching through performance: lessons delivered with song, story and character so that people enjoy them and remember them.",
      },
      {
        q: "Can A Prelude to Success be part of a larger event?",
        a: "Yes. It is often used to open a conference, gala or church gathering, and it can be combined with a Keynote Concert.",
      },
      { q: "How much does it cost?", a: QUOTE_NOTE },
    ],
  },
  {
    slug: "custom-songs",
    name: "Custom songs",
    interest: "Custom song",
    metaTitle: "Custom Songs: Original Songs Written for You | David Dixon",
    metaDescription:
      "Have David Dixon write an original song that tells your story, for a business, ministry, wedding, anniversary or retirement. Tell us about your occasion.",
    serviceType: "Custom song writing",
    kicker: "Custom songs",
    h1a: "A song written",
    h1b: "to tell your story.",
    lede: "We have all been inspired by music that moves us. David writes original songs that tell your story with enthusiasm, excitement and a call to action.",
    introHeading: "Music that carries your message",
    intro: [
      "A custom song captures what matters to you in a form people remember and want to hear again. David writes for businesses and influencers, for branding, marketing and events, and for personal milestones.",
      "Weddings, anniversaries, birthdays and retirements are among the occasions people choose a custom song for.",
    ],
    facts: [
      { label: "For", text: "Businesses, ministries, influencers and families." },
      { label: "Occasions", text: "Weddings, anniversaries, birthdays, retirements and more." },
      { label: "Price", text: "Quoted for each song after a short conversation." },
    ],
    stories: {
      eyebrow: "Songs written for clients",
      heading: "A few songs David has written for others",
      items: [
        {
          title: "“You Are My Precious People”",
          text: "Written for Precious People Ministries, who asked David to set Isaiah 43:1–3 to music.",
        },
        {
          title: "“Crusin”",
          text: "Written for the Orange County Cruising Association, who asked for a song that told their story.",
        },
        { title: "“I’m Standing on the Inside”", text: "Written for Miss Wheelchair America Padgett." },
        {
          title: "“Riding on a Spaceship They Called Challenger”",
          text: "Written for The Challenger Foundation as a memoir of the Challenger events.",
        },
      ],
    },
    steps: [
      { title: "Tell us about your occasion", text: "Share who the song is for, the occasion, and what you want it to say." },
      { title: "David writes your song", text: "He turns your story into an original song." },
      { title: "You receive your song", text: "Ready to share, play and treasure." },
    ],
    faq: [
      {
        q: "What is a custom song?",
        a: "A custom song is an original song written for you. It tells your story and, for a business or ministry, can include a call to action.",
      },
      {
        q: "Who can order a custom song?",
        a: "Businesses and influencers who want a song for branding, marketing or events, and anyone marking a personal occasion such as a wedding, anniversary, birthday or retirement.",
      },
      {
        q: "What do I need to tell you?",
        a: "Tell us who the song is for, the occasion, the goal or message, and a title if you already have one in mind. A short conversation can fill in the rest.",
      },
      { q: "How much does a custom song cost?", a: QUOTE_NOTE },
    ],
  },
];

export const serviceBySlug = (slug: ServiceContent["slug"]) => SERVICES.find((s) => s.slug === slug)!;
