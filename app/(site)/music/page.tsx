import type { Metadata } from "next";
import Image from "next/image";
import { ALBUMS } from "@/lib/music";
import { reconcileCheckoutSession } from "@/lib/stripeFulfillment";
import { rv } from "@/lib/reveal";
import { davidPage } from "@/lib/seo";
import styles from "../site.module.css";
import { RiseWords } from "../RiseWords";
import { JsonLd } from "@/components/JsonLd";
import { graph, musicNode } from "@/lib/schema";
import { Breadcrumbs } from "../Breadcrumbs";
import { SuccessMark } from "../SuccessMark";
import { GiftForm } from "./GiftForm";
import { GiftNudge } from "./GiftNudge";
import { NewsletterForm } from "@/components/NewsletterForm";

const TITLE = "Free Music Downloads by David Dixon | Gospel & More";
const DESCRIPTION =
  "Nine free albums by David Dixon: gospel, Broadway, pop and opera, country, Christmas and songs for life. Download free and give if it blesses you.";

export const metadata: Metadata = davidPage({
  title: TITLE,
  description: DESCRIPTION,
  path: "/music",
});

type SearchParams = { thanks?: string; error?: string; session_id?: string };

export default async function MusicPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { thanks, error, session_id: sessionId } = await searchParams;
  if (thanks === "1") await reconcileCheckoutSession(sessionId);

  return (
    <>
      <GiftNudge />
      <section className={styles.hero}>
        <JsonLd data={graph(musicNode())} />
        <Breadcrumbs trail={[{ name: "Music", path: "/music" }]} />
        <p className={styles.kicker}>Music · Free to download</p>
        <h1 className={styles.title}>
          <RiseWords text="Nine albums," />{" "}
          <em>
            <RiseWords text="freely given." start={2} />
          </em>
        </h1>
        <p className={styles.lede}>
          David believes music is meant to be shared. Every album below is free
          to download. If a song encourages you, you are welcome to give a gift
          to help him keep making them.
        </p>
        <div className={styles.ctaRow}>
          <a href="#albums" className={styles.btn}>
            Browse the albums ↓
          </a>
          <a href="#gift" className={styles.btnGold}>
            <span aria-hidden="true">♥</span> Give a gift
          </a>
        </div>
      </section>

      <section id="albums" className={styles.section}>
        <p className={styles.eyebrow} {...rv(0)}>
          The albums
        </p>
        <h2 className={styles.h2} {...rv(1)}>
          Pick one and download
        </h2>
        <ul className={styles.albums}>
          {ALBUMS.map((a, i) => (
            <li key={a.slug} className={styles.album} {...rv(i % 3, "scale")}>
              <a
                href={a.downloadUrl}
                data-download=""
                target="_blank"
                rel="noopener noreferrer"
                className={styles.albumLink}
              >
                <Image
                  src={a.cover}
                  alt={`${a.title} album cover`}
                  width={400}
                  height={400}
                  sizes="(max-width: 560px) 46vw, (max-width: 900px) 30vw, 300px"
                  priority={i < 3}
                  className={styles.cover}
                />
                <span className={styles.albumTitle}>{a.title}</span>
                <span className={styles.albumCta}>
                  Free download →
                  <span className={styles.srOnly}> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <aside className={styles.giftBand} {...rv(0)}>
          <p>
            <strong>Every album is free.</strong> If one of them lifted you, a
            gift of any size keeps the songs coming.
          </p>
          <a href="#gift" className={styles.btnGold}>
            <span aria-hidden="true">♥</span> Give a gift
          </a>
        </aside>
      </section>

      <section id="gift" className={`${styles.section} ${styles.giftSection}`}>
        <div className={styles.split}>
          <div {...rv(0)}>
            <p className={styles.eyebrow}>Optional · Always welcome</p>
            <h2 className={styles.h2}>Free to receive. Golden to give.</h2>
            <div className={`${styles.prose} ${styles.proseTop}`}>
              <p>
                Nothing here is locked behind a price, and it never will be. But
                free is not the same as worthless. Every song took time, craft
                and care, and a gift is the simplest way to say thank you.
              </p>
            </div>
            <ul className={styles.giftWhy}>
              <li>Helps David keep writing, recording and sharing songs</li>
              <li>Keeps every album free for the next person who needs it</li>
              <li>Any amount, from $1. A receipt is emailed to you</li>
            </ul>
          </div>
          <div {...rv(1)}>
            {thanks === "1" ? (
              <div className={styles.thanks} role="status">
                <SuccessMark />
                <h2>Thank you for your generosity</h2>
                <p>
                  Your gift is received. A receipt from Stripe is on its way to
                  your inbox.
                </p>
              </div>
            ) : (
              <>
                {error === "cancelled" ? (
                  <p className={styles.notice}>
                    Checkout was cancelled. No gift was charged. You can try
                    again below.
                  </p>
                ) : null}
                <GiftForm />
              </>
            )}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDeep}`}>
        <div className={styles.split}>
          <div {...rv(0)}>
            <p className={styles.eyebrow}>Stay in touch</p>
            <h2 className={styles.h2}>Never miss a new song.</h2>
          </div>
          <div {...rv(1)}>
            <NewsletterForm
              source="music"
              tone="light"
              heading="New albums, straight to your inbox"
              text="A short note when there is a new album, a new event or something worth sharing. No spam, and you can leave any time."
            />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`}>
        <p className={styles.eyebrow} {...rv(0)}>
          Want David at your event?
        </p>
        <h2 className={styles.h2} {...rv(1)}>
          Hear it live.
        </h2>
        <div className={styles.ctaRow} {...rv(2)}>
          <a href="/contact" className={styles.btn}>
            Book David →
          </a>
          <a
            href="https://www.youtube.com/@DavidDixon7"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ghost}
          >
            Watch on YouTube
          </a>
        </div>
      </section>
    </>
  );
}
