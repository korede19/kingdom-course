import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/session";
import { SERVICES } from "@/lib/services";
import { LESSONS } from "@/lib/lessons-data";
import { BrandLink, MegaNav, MenuButton, SkipLink } from "@/components/PrimaryNav";
import { faqNode, personNode } from "@/lib/schema";
import { ids, PHONE } from "@/lib/site";
import { FOOTER_ITEMS, SIGN_IN } from "@/lib/nav";
import { ALBUMS } from "@/lib/music";
import { QuickBooking } from "@/components/QuickBooking";
import { TESTIMONIALS } from "@/lib/testimonials";
import { BOOKING_EVENT_TYPES } from "@/lib/booking";
import { NewsletterForm } from "@/components/NewsletterForm";
import { LandingMotion } from "./LandingMotion";
import styles from "./landing.module.css";

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://kingdomcultureacademy.com").replace(/\/$/, "");

const SERVICE_CARDS = [
  {
    slug: "keynote-concert",
    title: "Keynote Concert",
    label: "Talk + live music",
    text: "A keynote talk woven together with live music, so the message is felt as well as heard.",
    tags: ["Conferences", "Galas", "Churches"],
    image: "/images/david/smile.jpg",
    focus: "50% 22%",
  },
  {
    slug: "prelude-to-success",
    title: "A Prelude to Success",
    label: "Signature stage show",
    text: "Historical and Broadway characters brought to life, blending education and entertainment.",
    tags: ["Corporate", "Galas", "Churches"],
    image: "/images/david/silhouette.jpg",
    focus: "70% 40%",
  },
  {
    slug: "custom-songs",
    title: "Custom Songs",
    label: "An original song",
    text: "A song written for your story, your mission or your moment, with a clear call to action.",
    tags: ["Fundraisers", "Organisations", "Celebrations"],
    image: "/images/david/christmas.jpg",
    focus: "45% 30%",
  },
];

const PROOF = ["Xerox", "Rolls-Royce", "Marriott Hotels", "AT&T", "Coca-Cola", "Disney", "ESPN", "Anaheim Angels"];

const WHO = [
  { type: "Corporate event or conference", title: "Companies and conferences", text: "A keynote your team will remember, with music that makes it stick." },
  { type: "Church or ministry event", title: "Churches and ministries", text: "Worship, story and a message that fits your gathering." },
  { type: "Fundraiser or gala", title: "Fundraisers and galas", text: "An evening of music and heart that moves people to give." },
  { type: "Private or family celebration", title: "Private celebrations", text: "A song written for your family, anniversary or milestone." },
];

const PAGE_TITLE = "David Dixon | Keynote Concert, Music and Free Online Course";
const PAGE_DESCRIPTION =
  "Book David Dixon for a keynote and live concert in one program. Hear his music, and take the free ten-lesson Kingdom Culture Academy online course.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

/** Scroll-reveal hook-up: `LandingMotion` flips `data-in` when the element enters the viewport. */
function rv(kind: "up" | "row" | "scale" | "words" | "line", delay = 0) {
  return { "data-reveal": kind, style: { "--d": delay } as CssVars };
}

/** Splits text into words that rise out of a mask, one after another. */
function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className={styles.word} style={{ "--i": start + i } as CssVars}>
            <span className={styles.wordInner}>{word}</span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

function buildJsonLd() {
  const org = `${APP_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: "Kingdom Culture Academy",
        alternateName: "KCA",
        url: APP_URL,
        logo: `${APP_URL}/icon.svg`,
        founder: { "@id": ids.person },
      },
      personNode(),
      faqNode(SERVICES[0].faq),
      {
        "@type": "WebSite",
        "@id": `${APP_URL}/#website`,
        url: APP_URL,
        name: "Kingdom Culture Academy",
        inLanguage: "en",
        publisher: { "@id": org },
      },
    ],
  };
}

export default async function LandingPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const defaultType = (BOOKING_EVENT_TYPES as readonly string[]).includes(type ?? "") ? type : undefined;

  const user = await getSessionUser();
  if (user) redirect("/dashboard");

  return (
    <div className={styles.page} data-landing="">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c") }}
      />
      <LandingMotion />
      <SkipLink />

      {/* ───────── Nav (fixed) ───────── */}
      <header className={styles.nav}>
        <BrandLink className={styles.wordmark} kcaHeight={40} />
        <MegaNav />
        <div className={styles.navActions}>
          <Link href={SIGN_IN.href} className={styles.navSignIn}>
            {SIGN_IN.label}
          </Link>
          <Link href="/support" className={styles.navGive}>
            <span aria-hidden="true">♥</span> Give
          </Link>
          <Link href="/contact" className={styles.navSignUp}>
            Book David
          </Link>
          <MenuButton />
        </div>
        <div className={styles.progress} aria-hidden="true" />
      </header>

      <main id="content">
        {/* ───────── Hero: the Keynote Concert comes first ───────── */}
        <section className={`${styles.hero} ${styles.keynoteHero}`}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <div
                className={`${styles.paths} ${styles.intro}`}
                style={{ "--d": 0 } as CssVars}
              >
                <span className={styles.pathMain} aria-current="page">
                  Keynote Concert
                </span>
                <Link href="/free-course" className={styles.pathHere}>
                  Free online course <span aria-hidden="true">→</span>
                </Link>
              </div>
              <p
                className={`${styles.kicker} ${styles.intro}`}
                style={{ "--d": 0 } as CssVars}
              >
                David Dixon · Keynote speaker and singer
              </p>
              <h1 className={`${styles.headline} ${styles.keynoteHeadline}`}>
                <Words text="A keynote and a concert," />
                <em>
                  <Words text="in one unforgettable program." start={5} />
                </em>
              </h1>
              <p
                className={`${styles.lede} ${styles.intro}`}
                style={{ "--d": 1 } as CssVars}
              >
                Live music, true stories and a message shaped around your
                audience, for conferences, company events, galas, churches and
                communities.
              </p>
              <div
                className={`${styles.ctaRow} ${styles.intro}`}
                style={{ "--d": 3 } as CssVars}
              >
                <Link href="/contact" className={styles.ctaPrimary}>
                  Book David
                  <span aria-hidden="true">→</span>
                </Link>
                <Link href="/keynote-concert" className={styles.ctaGhost}>
                  See how it works
                </Link>
              </div>
            </div>

            <figure className={styles.portrait}>
              <Image
                src="/images/david/portrait.jpg"
                alt="David Dixon speaking into a microphone"
                fill
                priority
                sizes="(min-width: 1000px) 420px, 90vw"
                className={styles.portraitImage}
              />
              <div className={styles.portraitShade} />
              <figcaption className={styles.portraitCaption}>
                <q>“WOW” you filled the arena without a microphone.</q>
                <span>IceDogs Hockey, Long Beach</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ───────── Proof strip ───────── */}
        <section className={styles.proof} aria-label="Organisations David has performed for">
          <p>Trusted by</p>
          <ul>
            {PROOF.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </section>

        {/* ───────── Availability bar ───────── */}
        <section className={styles.availBar} aria-label="Request a quote">
          <p>
            <strong>Planning an event?</strong> Tell us the date and we will check David’s availability.
          </p>
          <div>
            <Link href="#book" className={styles.availCta}>
              Request a quote
            </Link>
            <a href={`tel:${PHONE.tel}`} className={styles.availPhone}>
              or call {PHONE.display}
            </a>
          </div>
        </section>

        {/* ───────── Services ───────── */}
        <section className={styles.services}>
          <div className={styles.svcHead}>
            <div>
              <p className={styles.eyebrow} {...rv("up")}>
                What David offers
              </p>
              <h2 className={styles.h2} {...rv("words", 1)}>
                <Words text="Three ways to bring him to your event." />
              </h2>
            </div>
            <p className={styles.svcLede} {...rv("up", 3)}>
              Every event is different, so there is no price list. Tell us about your audience and we will send
              a quote shaped around it.
            </p>
          </div>
          <ul className={styles.svcGrid}>
            {SERVICE_CARDS.map((card, i) => (
              <li key={card.slug} className={styles.svcCard} {...rv("up", i)}>
                <Link href={`/${card.slug}`} className={styles.svcMedia} aria-label={`${card.title}: learn more`}>
                  <Image
                    src={card.image}
                    alt=""
                    width={640}
                    height={480}
                    sizes="(min-width: 900px) 380px, 90vw"
                    style={{ objectPosition: card.focus }}
                  />
                  <span className={styles.svcLabel}>{card.label}</span>
                </Link>
                <div className={styles.svcBody}>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                  <ul className={styles.svcTags} aria-label="Best for">
                    {card.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className={styles.svcActions}>
                    <Link href="/contact" className={styles.svcQuote}>
                      Request a quote
                    </Link>
                    <Link href={`/${card.slug}`} className={styles.svcMore}>
                      Learn more <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── Who books David ───────── */}
        <section className={styles.who}>
          <p className={styles.eyebrow} {...rv("up")}>
            Who books David
          </p>
          <ul className={styles.whoGrid}>
            {WHO.map((w, i) => (
              <li key={w.type} {...rv("up", i)}>
                <Link href={`/?type=${encodeURIComponent(w.type)}#book`} scroll>
                  <strong>{w.title}</strong>
                  <span>{w.text}</span>
                  <em>Request a quote →</em>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── Testimonials ───────── */}
        <section className={styles.voices}>
          <p className={styles.eyebrow} {...rv("up")}>
            In their words
          </p>
          <div className={styles.voiceGrid}>
            {TESTIMONIALS.map((t, i) => (
              <figure key={t.by} className={styles.voice} {...rv("up", i)}>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <strong>{t.by}</strong>
                  <span>{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className={styles.voiceMore}>
            <Link href="/past-events">See past events →</Link>
          </p>
        </section>

        {/* ───────── How booking works + quick form ───────── */}
        <section id="book" className={styles.bookSection}>
          <div className={styles.bookInner}>
            <div>
              <p className={styles.eyebrow} {...rv("up")}>
                How booking works
              </p>
              <h2 className={styles.h2} {...rv("words", 1)}>
                <Words text="Simple from first message to standing ovation." />
              </h2>
              <ol className={styles.bookSteps} {...rv("up", 2)}>
                {SERVICES[0].steps.map((step, i) => (
                  <li key={step.title}>
                    <span aria-hidden="true">{i + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className={styles.callLine}>
                Prefer to talk? Call <a href={`tel:${PHONE.tel}`}>{PHONE.display}</a>
              </p>
            </div>
            <QuickBooking defaultType={defaultType} />
          </div>
        </section>

        {/* ───────── Free music ───────── */}
        <section id="music" className={styles.music}>
          <div className={styles.musicInner}>
            <div className={styles.musicCopy}>
              <p className={styles.eyebrow} {...rv("up")}>
                Music by David Dixon
              </p>
              <h2 className={styles.h2} {...rv("words", 1)}>
                <Words text="Songs for the journey." />
              </h2>
              <p className={styles.sectionLede} {...rv("up", 3)}>
                Nine albums of gospel, Broadway, pop and opera, country and
                more. Every one is free to download. If a song lifts you, give a
                gift to keep them coming.
              </p>
              <div className={styles.musicActions} {...rv("up", 4)}>
                <Link href="/music" className={styles.ctaPrimary}>
                  Browse the albums
                  <span aria-hidden="true">→</span>
                </Link>
                <Link href="/music#gift" className={styles.giftLink}>
                  <span aria-hidden="true">♥</span> Give a gift
                </Link>
              </div>
              <div className={styles.musicGive} {...rv("up", 4)}>
                <p>
                  <strong>Free to you, not free to make.</strong> Give monthly:
                </p>
                <div>
                  {[10, 25, 50].map((a) => (
                    <Link key={a} href={`/support?amount=${a}&frequency=monthly`}>
                      ${a}
                    </Link>
                  ))}
                  <Link href="/support?frequency=once">One time</Link>
                </div>
              </div>
            </div>

            <ul className={styles.shelf} {...rv("scale", 2)} aria-label="David Dixon's nine albums">
              {ALBUMS.map((album) => (
                <li key={album.slug}>
                  <Link href="/music#albums" className={styles.shelfItem}>
                    <span className={styles.shelfCover}>
                      <Image
                        src={album.cover}
                        alt=""
                        width={240}
                        height={240}
                        sizes="(min-width: 960px) 170px, 28vw"
                      />
                    </span>
                    <span className={styles.shelfTitle}>{album.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className={styles.musicNews} {...rv("up", 5)}>
              <NewsletterForm source="home" tone="light" heading="Hear about new music first" />
            </div>
          </div>
        </section>

        {/* ───────── The free online course ───────── */}
        <section id="course" className={styles.courseBand}>
          <div className={styles.courseBandInner}>
            <div>
              <p className={styles.eyebrow} {...rv("up")}>
                Also from David · Free online course
              </p>
              <h2 className={styles.h2} {...rv("words", 1)}>
                <Words text="Learn the culture of heaven." />
              </h2>
              <p className={styles.sectionLede} {...rv("up", 3)}>
                Seek, study, know first the culture of the Heaven, then you will
                know and fulfill God’s will for your life. The Kingdom Culture
                Academy is a free, self-paced course you can start today.
              </p>
              <div className={styles.musicActions} {...rv("up", 4)}>
                <Link href="/login?mode=register" className={styles.ctaPrimary}>
                  Begin the journey
                  <span aria-hidden="true">→</span>
                </Link>
                <Link href="/free-course" className={styles.giftLink}>
                  See the ten lessons <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <dl className={styles.courseFacts} {...rv("up", 2)}>
              <div>
                <dd data-count={LESSONS.length}>{LESSONS.length}</dd>
                <dt>Lessons</dt>
              </div>
              <div>
                <dd data-count={LESSONS.length}>{LESSONS.length}</dd>
                <dt>Badges to earn</dt>
              </div>
              <div>
                <dd data-count={1}>1</dd>
                <dt>Certificate</dt>
              </div>
            </dl>
          </div>
        </section>

        {/* ───────── FAQ ───────── */}
        <section className={styles.faqSection}>
          <p className={styles.eyebrow} {...rv("up")}>
            Questions, answered
          </p>
          <div className={styles.faqList}>
            {SERVICES[0].faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.closing}>
          <p className={styles.closingVerse} {...rv("words")}>
            <Words text="Let’s make your event unforgettable." />
          </p>
          <p className={styles.closingRef} {...rv("up", 4)}>
            We reply within two working days
          </p>
          <div className={styles.closingCta} {...rv("up", 5)}>
            <Link href="/contact" className={styles.ctaPrimary}>
              Book David
              <span aria-hidden="true">→</span>
            </Link>
            <a href={`tel:${PHONE.tel}`} className={styles.closingSignIn}>
              Call {PHONE.display}
            </a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div>
            <div className={styles.footerBrand}>David Dixon</div>
            <p className={styles.footerLine}>The SingInspirationalist · Keynote speaker, singer and author</p>
            <p className={styles.footerLine}><a href={`tel:${PHONE.tel}`}>{PHONE.display}</a></p>
          </div>
          <nav aria-label="Footer">
            {FOOTER_ITEMS.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} David Dixon · <Link href="/free-course">Kingdom Culture Academy</Link></span>
          <nav aria-label="Legal">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </div>
      </footer>

      <div className={styles.stickyBar}>
        <a href={`tel:${PHONE.tel}`} aria-label={`Call ${PHONE.display}`}>
          Call
        </a>
        <Link href="/contact">Book David</Link>
      </div>
    </div>
  );
}
