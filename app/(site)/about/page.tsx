import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { graph, personNode } from "@/lib/schema";
import { Breadcrumbs } from "../Breadcrumbs";
import { rv } from "@/lib/reveal";
import { davidPage } from "@/lib/seo";
import styles from "../site.module.css";
import { RiseWords } from "../RiseWords";

const TITLE = "David Dixon | Keynote Speaker, Singer & Author";
const DESCRIPTION =
  "David Dixon, The SingInspirationalist: keynote speaker, singer, songwriter and author. Music, story and message for corporate events and churches.";

export const metadata: Metadata = davidPage({
  title: TITLE,
  description: DESCRIPTION,
  path: "/about",
  type: "profile",
});

const CLIENTS = [
  "Xerox",
  "Marriott Hotels",
  "AT&T",
  "Coca-Cola",
  "Harley-Davidson",
  "Disney",
  "ESPN",
  "Rotary International World Convention",
  "FGBMFI 50th Anniversary World Convention",
  "Orange County Performing Arts Center",
];

export default function DavePage() {
  return (
    <>
      <JsonLd data={graph(personNode())} />

      <section className={`${styles.hero} ${styles.heroPortrait}`}>
        <div className={styles.heroPhoto}>
          <Image
            src="/images/david/portrait.jpg"
            alt="David Dixon speaking into a microphone"
            fill
            priority
            sizes="(min-width: 721px) 52vw, 100vw"
          />
        </div>
        <Breadcrumbs trail={[{ name: "About David", path: "/about" }]} />
        <p className={styles.kicker}>David Dixon · The SingInspirationalist</p>
        <h1 className={styles.title}>
          <RiseWords text="Music, story and message" />{" "}
          <em>
            <RiseWords text="that moves a room." start={4} />
          </em>
        </h1>
        <p className={styles.lede}>
          David is a speaker, singer, songwriter and author who has spent
          decades helping audiences see their own purpose, through keynotes that
          sing and songs that carry a message.
        </p>
        <div className={styles.ctaRow}>
          <Link href="/contact" className={styles.btn}>
            Book David →
          </Link>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.split}>
          <div {...rv(0)}>
            <p className={styles.eyebrow}>The story</p>
            <h2 className={styles.h2}>
              “I paint with music and emotions on the canvas of the heart.”
            </h2>
          </div>
          <div className={styles.prose} {...rv(1)}>
            <p>
              David Dixon is known to audiences as The SingInspirationalist: a
              singer, songwriter, motivational speaker and what he calls an
              “edutainer”, someone who teaches through performance. His keynotes
              balance creative music, inspirational stories and practical,
              motivational content, built around the room he is speaking to.
            </p>
            <p>
              He holds a B.A. in Vocal Performance and Bible from Azusa Pacific
              University, is an ordained minister and marriage counselor, and is
              the author of <em>Happily Ever After: Argument Resolution</em>.
              His work moves easily between boardrooms, conventions, churches
              and ministries.
            </p>
            <p>
              Today he also serves as an ambassador of the Kingdom of Heaven,
              carrying the same message of purpose and belonging into every
              room he is invited to.
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDeep}`}>
        <p className={styles.eyebrow} {...rv(0)}>
          Ways to work with David
        </p>
        <h2 className={styles.h2} {...rv(1)}>
          Three ways to bring the message to your people
        </h2>
        <div className={styles.cards}>
          <article className={styles.card} {...rv(0)}>
            <h3>Keynote Concert</h3>
            <p>
              A keynote and a concert in one. Before the event, David learns
              your audience, goals and objectives, then shapes the talk and the
              songs around them.
            </p>
            <ul>
              <li>Company culture and team building</li>
              <li>Leadership and entrepreneurship</li>
              <li>Personal purpose and development</li>
            </ul>
            <Link
              href="/contact?interest=Keynote%20Concert"
              className={styles.cardLink}
            >
              Request this for your event →
            </Link>
          </article>
          <article className={styles.card} {...rv(1)}>
            <h3>A Prelude to Success</h3>
            <p>
              David’s signature stage show: edutainment that brings historical
              and Broadway characters to life to open a conference, a gala or a
              church gathering.
            </p>
            <Link
              href="/contact?interest=A%20Prelude%20to%20Success"
              className={styles.cardLink}
            >
              Request this for your event →
            </Link>
          </article>
          <article className={styles.card} {...rv(2)}>
            <h3>Custom songs</h3>
            <p>
              An original song written to tell your story: for a brand, a
              ministry, a wedding, an anniversary or a retirement. Enthusiasm,
              excitement and a call to action, set to music.
            </p>
            <Link
              href="/contact?interest=Custom%20song"
              className={styles.cardLink}
            >
              Start a conversation →
            </Link>
          </article>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`}>
        <p className={styles.eyebrow} {...rv(0)}>
          Trusted on stages worldwide
        </p>
        <blockquote className={styles.quote} {...rv(1)}>
          Let’s make the rest of our lives the best of our lives.
          <cite>David’s signature message</cite>
        </blockquote>
        <ul
          className={styles.clients}
          aria-label="Organisations David has performed for"
        >
          {CLIENTS.map((c, i) => (
            <li key={c} {...rv(Math.min(i, 8))}>
              {c}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <div className={styles.split}>
          <div {...rv(0)}>
            <p className={styles.eyebrow}>At a glance</p>
            <h2 className={styles.h2}>Planning an event?</h2>
          </div>
          <div {...rv(1)}>
            <ul className={styles.facts}>
              <li>
                <strong>Audiences</strong>Corporate events, conferences,
                conventions, churches and ministries.
              </li>
              <li>
                <strong>Format</strong>Keynote, concert, stage show, breakout
                workshop, or all of them.
              </li>
              <li>
                <strong>Next step</strong>Tell us about your event and David’s
                team will reply within two working days.
              </li>
            </ul>
            <div className={styles.ctaRow}>
              <Link
                href="/contact"
                className={`${styles.btn} ${styles.btnInk}`}
              >
                Book David →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
