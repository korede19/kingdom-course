import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/services";
import { BrandLink, MegaNav, MenuButton, SkipLink } from "@/components/PrimaryNav";
import { faqNode, personNode } from "@/lib/schema";
import { ids, PHONE, APP_URL } from "@/lib/site";
import { FOOTER_ITEMS } from "@/lib/nav";
import { ALBUMS } from "@/lib/music";
import { GiveBand } from "@/components/GiveBand";
import { QuickBooking } from "@/components/QuickBooking";
import { Sleeve } from "@/components/Sleeve";
import { Staves } from "@/components/Staves";
import { TOUR } from "@/lib/clients";
import { TESTIMONIALS } from "@/lib/testimonials";
import { BOOKING_EVENT_TYPES } from "@/lib/booking";
import { NewsletterForm } from "@/components/NewsletterForm";
import { LandingMotion } from "./LandingMotion";
import styles from "./landing.module.css";


const POSTERS = [
  {
    slug: "keynote-concert",
    title: ["Keynote", "Concert"],
    label: "Talk and live music",
    text: "A keynote talk woven together with live music, so the message is felt as well as heard.",
    bestFor: "Conferences, galas, churches",
    art: "portrait",
  },
  {
    slug: "prelude-to-success",
    title: ["A Prelude", "to Success"],
    label: "Signature stage show",
    text: "Historical and Broadway characters brought to life, blending education and entertainment.",
    bestFor: "Corporate events, galas, churches",
    art: "spotlight",
  },
  {
    slug: "custom-songs",
    title: ["Custom", "Songs"],
    label: "An original song",
    text: "A song written for your story, your mission or your moment, with a clear call to action.",
    bestFor: "Fundraisers, organisations, celebrations",
    art: "staves",
  },
] as const;

const PROOF = ["Xerox", "Rolls-Royce", "Marriott Hotels", "AT&T", "Coca-Cola", "Disney", "ESPN", "Anaheim Angels"];

const WHO = [
  { type: "Corporate event or conference", title: "Companies and conferences", text: "A keynote your team will remember, with music that makes it stick." },
  { type: "Church or ministry event", title: "Churches and ministries", text: "Worship, story and a message that fits your gathering." },
  { type: "Fundraiser or gala", title: "Fundraisers and galas", text: "An evening of music and heart that moves people to give." },
  { type: "Private or family celebration", title: "Private celebrations", text: "A song written for your family, anniversary or milestone." },
];

const PAGE_TITLE = "David Dixon | Keynote Concert and Music";
const PAGE_DESCRIPTION =
  "Book David Dixon for a keynote and live concert in one program. Hear and download his music.";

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
function rv(kind: "up", delay = 0) {
  return { "data-reveal": kind, style: { "--d": delay } as CssVars };
}

function buildJsonLd() {
  const org = `${APP_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: "David Dixon",
        alternateName: "The SingInspirationalist",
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
        name: "David Dixon · Keynote Concert",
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

  // The two quotes that are about a performance. The rest are on Past Events.
  const voices = [...TESTIMONIALS].sort((x, y) => x.quote.length - y.quote.length).slice(0, 2);

  return (
    <div className={styles.page} data-landing="">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c") }}
      />
      <LandingMotion />
      <SkipLink />

      <header className={styles.nav}>
        <BrandLink className={styles.wordmark} />
        <MegaNav />
        <div className={styles.navActions}>
          <Link href="/support" className={styles.navGive}>
            <span aria-hidden="true">♥</span> Give
          </Link>
          <Link href="/contact" className={styles.navCta}>
            Book David
          </Link>
          <MenuButton />
        </div>
        <div className={styles.progress} aria-hidden="true" />
      </header>

      <main id="content">
        {/* ───────── The poster: David, singing, against the sunset ───────── */}
        <section className={styles.hero}>
          <div className={styles.sun} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          {/* A plain <img>: it is a small vector file, so the image optimiser has nothing to add. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/david/silhouette.svg"
            alt="David Dixon in silhouette, singing into a microphone beside his guitar"
            width={2400}
            height={1596}
            fetchPriority="high"
            className={styles.figure}
          />
          <div className={styles.ground} aria-hidden="true" />

          <div className={styles.heroCopy}>
            <h1 className={styles.headline}>
              <span className={styles.l1}>A keynote</span> <span className={styles.l2}>and a concert,</span>{" "}
              <span className={styles.l3}>in one unforgettable program.</span>
            </h1>
            <p className={styles.lede}>
              David Dixon brings live music, true stories and a message shaped around your audience.
            </p>
            <div className={styles.ctaRow}>
              <Link href="/contact" className={styles.btnInk}>
                Book David
              </Link>
              <Link href="/keynote-concert" className={styles.textLink}>
                See how it works
              </Link>
            </div>
          </div>
        </section>

        {/* ───────── Billing: who he has played for ───────── */}
        <section className={styles.billing} aria-label="Organisations David has performed for">
          <p className={styles.billingLead}>He has performed for</p>
          <ul className={styles.bill}>
            {PROOF.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <div className={styles.avail}>
            <p>
              <strong>Planning an event?</strong> Tell us the date and we will check David’s availability.
            </p>
            <div>
              <Link href="#book" className={styles.btnGold}>
                Request a quote
              </Link>
              <a href={`tel:${PHONE.tel}`} className={styles.availPhone}>
                or call {PHONE.display}
              </a>
            </div>
          </div>
        </section>

        {/* ───────── Three shows, three posters ───────── */}
        <section className={styles.shows}>
          <div className={styles.showsHead}>
            <h2 className={styles.h2} {...rv("up")}>
              Three ways to bring him to your event
            </h2>
            <p {...rv("up", 1)}>
              Every event is different, so there is no price list. Tell us about your audience and we will send a
              quote shaped around it.
            </p>
          </div>
          <ul className={styles.posters}>
            {POSTERS.map((p, i) => (
              <li key={p.slug} {...rv("up", i)}>
                <Link href={`/${p.slug}`} className={styles.poster} data-art={p.art}>
                  {p.art === "portrait" ? (
                    <span className={styles.duotone} aria-hidden="true">
                      <Image src="/images/david/portrait.jpg" alt="" fill sizes="(min-width: 900px) 400px, 92vw" />
                    </span>
                  ) : p.art === "spotlight" ? (
                    <span className={styles.spot} aria-hidden="true" />
                  ) : (
                    <Staves className={styles.staves} />
                  )}
                  <span className={styles.posterLabel}>{p.label}</span>
                  <h3 className={styles.posterTitle}>
                    <span>{p.title[0]}</span> <span>{p.title[1]}</span>
                  </h3>
                </Link>
                <p className={styles.showText}>{p.text}</p>
                <p className={styles.showFor}>Best for: {p.bestFor}</p>
                <div className={styles.showActions}>
                  <Link href="/contact" className={styles.btnInk}>
                    Request a quote
                  </Link>
                  <Link href={`/${p.slug}`} className={styles.textLink}>
                    Learn more
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── Who books David ───────── */}
        <section className={styles.who}>
          <h2 className={styles.h2} {...rv("up")}>
            Who books David
          </h2>
          <ul className={styles.whoList}>
            {WHO.map((w, i) => (
              <li key={w.type} {...rv("up", i)}>
                <Link href={`/?type=${encodeURIComponent(w.type)}#book`} scroll>
                  <strong>{w.title}</strong>
                  <span>{w.text}</span>
                  <em>Request a quote</em>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────── Voices ───────── */}
        <section className={styles.voices}>
          <h2 className={styles.tourTitle} {...rv("up")}>
            Stages that mattered
          </h2>
          <ul className={styles.tour}>
            {TOUR.filter((t) => t.home).map((t) => (
              <li key={t.what}>
                <span>{t.when}</span>
                <strong>{t.what}</strong>
                <em>{t.where}</em>
              </li>
            ))}
          </ul>
          <div className={styles.voiceGrid}>
            {voices.map((t, i) => (
              <figure key={t.by} {...rv("up", i)}>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <strong>{t.by}</strong>
                  <span>{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <Link href="/past-events" className={styles.textLink}>
            See past events
          </Link>
        </section>

        {/* ───────── Booking ───────── */}
        <section id="book" className={styles.book}>
          <div>
            <h2 className={styles.h2} {...rv("up")}>
              Simple from first message to standing ovation
            </h2>
            <ol className={styles.bookSteps} {...rv("up", 1)}>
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
        </section>

        {/* ───────── The record shelf ───────── */}
        <section id="music" className={styles.music}>
          <div className={styles.musicCopy}>
            <h2 className={styles.h2} {...rv("up")}>
              Nine albums, free to download
            </h2>
            <p className={styles.musicLede} {...rv("up", 1)}>
              Gospel, Broadway, pop and opera, country and more. If a song lifts you, give a gift to keep them
              coming.
            </p>
            <div className={styles.ctaRow} {...rv("up", 2)}>
              <Link href="/music" className={styles.btnGold}>
                Browse the albums
              </Link>
              <Link href="/music#gift" className={styles.textLink}>
                <span aria-hidden="true">♥</span> Give a gift
              </Link>
            </div>
            <div className={styles.musicNews} {...rv("up", 3)}>
              <NewsletterForm source="home" tone="dark" heading="Hear about new music first" />
            </div>
          </div>
          <ul className={styles.shelf} aria-label="David Dixon’s nine albums">
            {ALBUMS.map((album, i) => (
              <li key={album.slug} {...rv("up", i % 3)}>
                <Link href="/music#albums">
                  <Sleeve slug={album.slug} title={album.title} />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <GiveBand />

        {/* ───────── FAQ ───────── */}
        <section className={styles.faq}>
          <h2 className={styles.h2} {...rv("up")}>
            Good to know before you book
          </h2>
          <div className={styles.faqList}>
            {SERVICES[0].faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ───────── Curtain call ───────── */}
        <section className={styles.closing}>
          <h2 {...rv("up")}>
            <span>Let’s make your event</span> <span>unforgettable.</span>
          </h2>
          <div className={styles.ctaRow} {...rv("up", 1)}>
            <Link href="/contact" className={styles.btnGold}>
              Book David
            </Link>
            <a href={`tel:${PHONE.tel}`} className={styles.textLink}>
              Call {PHONE.display}
            </a>
          </div>
          <p>We reply within two working days.</p>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div>
            <p className={styles.footerBrand}>David Dixon</p>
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
          <span>© {new Date().getFullYear()} David Dixon</span>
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
