import type { Metadata } from "next";
import Link from "next/link";
import { rv } from "@/lib/reveal";
import { davidPage } from "@/lib/seo";
import styles from "../site.module.css";
import { RiseWords } from "../RiseWords";
import { Breadcrumbs } from "../Breadcrumbs";

const TITLE = "Clients & Past Events | David Dixon Keynote Speaker";
const DESCRIPTION =
  "Organisations and events David Dixon has performed for, including corporate conferences, world conventions, sporting events and Washington, D.C. gatherings.";

export const metadata: Metadata = davidPage({
  title: TITLE,
  description: DESCRIPTION,
  path: "/past-events",
});

const CLIENTS = [
  "Xerox",
  "Rolls-Royce",
  "Marriott Hotels",
  "Quixtar",
  "AT&T",
  "Coca-Cola",
  "Harley-Davidson",
  "LPGA",
  "Suzuki",
  "Disney",
  "ESPN",
  "Knott’s Berry Farm",
  "Anaheim Angels",
  "Long Beach Ice Dogs",
  "Orange County Performing Arts Center",
  "Orange County Philharmonic Society",
  "Rotary’s 100th Anniversary World Convention",
  "Lions Club Regional Convention",
  "California Bus Owners Association",
  "The Jonathan Club (Los Angeles Father-Daughter Event)",
  "Newport Nautical Museum Dedication",
  "Miss Wheelchair America",
  "FGBMFI 50th Anniversary World Convention",
];

const HIGHLIGHTS = [
  "Bush Inauguration, 2005: The First Ladies Tea",
  "9/11 Pentagon Pray for America Event with Pat Robertson, 2003",
  "United States Senate & House Chapel Facilities, 2001–2011",
  "Congressional Prayer Conference for Pastors, 2001–2011",
  "Supreme Court steps: Judge Roy Moore’s Ten Commandments Monument tour",
  "California Veterans Day Celebration with Gov. Gray Davis",
  "National Anthem at Angels Baseball",
  "Television appearances: TBN, CBS, OC Local",
];

const TESTIMONIALS = [
  {
    quote:
      "When you want to get serious about your talent, send me your resume and I’ll get you some auditions.",
    by: "Geo Elmer",
    role: "Managing Director, Circle in the Square Theatre, Broadway",
  },
  {
    quote:
      "Will you provide our Keynote Presentation for our personal New Year’s Eve Celebration of the Millennium?",
    by: "Ron Nulty",
    role: "Vice President, William Morris Agency",
  },
  {
    quote: "The fans want you back!",
    by: "Corky Lippert",
    role: "Anaheim Angels Baseball",
  },
  {
    quote: "“WOW” you filled the arena without a microphone.",
    by: "Sound Designer",
    role: "IceDogs Hockey, Long Beach, CA",
  },
];

export default function ClientsPage() {
  return (
    <>
      <section className={styles.hero}>
        <Breadcrumbs trail={[{ name: "Past Events", path: "/past-events" }]} />
        <p className={styles.kicker}>Clients &amp; performances</p>
        <h1 className={styles.title}>
          <RiseWords text="Trusted by rooms of" />{" "}
          <em>
            <RiseWords text="every kind." start={4} />
          </em>
        </h1>
        <p className={styles.lede}>
          From corporate conferences and world conventions to ball parks, arenas
          and the halls of Washington, D.C., David brings the same warmth and
          craft to every audience.
        </p>
        <div className={styles.ctaRow}>
          <Link href="/contact" className={styles.btn}>
            Book David →
          </Link>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.eyebrow} {...rv(0)}>
          People are talking
        </p>
        <h2 className={styles.h2} {...rv(1)}>
          In their words
        </h2>
        <div className={styles.quotes}>
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.by + t.role}
              className={styles.quoteCard}
              {...rv(i % 2)}
            >
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <strong>{t.by}</strong>
                <span>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDeep}`}>
        <div className={styles.split}>
          <div {...rv(0)}>
            <p className={styles.eyebrow}>Performance highlights</p>
            <h2 className={styles.h2}>Stages that mattered</h2>
          </div>
          <ul className={styles.facts}>
            {HIGHLIGHTS.map((h, i) => (
              <li key={h} {...rv(Math.min(i, 5))}>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`}>
        <p className={styles.eyebrow} {...rv(0)}>
          Happy clients
        </p>
        <h2 className={styles.h2} {...rv(1)}>
          Organisations David has worked with
        </h2>
        <ul className={styles.clients} aria-label="Clients">
          {CLIENTS.map((c, i) => (
            <li key={c} {...rv(Math.min(i, 8))}>
              {c}
            </li>
          ))}
        </ul>
        <div className={styles.ctaRow}>
          <Link href="/contact" className={styles.btn}>
            Plan your event →
          </Link>
        </div>
      </section>
    </>
  );
}
