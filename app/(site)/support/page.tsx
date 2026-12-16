import type { Metadata } from "next";
import Link from "next/link";
import { reconcileCheckoutSession } from "@/lib/stripeFulfillment";
import { rv } from "@/lib/reveal";
import { davidPage } from "@/lib/seo";
import styles from "../site.module.css";
import { RiseWords } from "../RiseWords";
import { Breadcrumbs } from "../Breadcrumbs";
import { SuccessMark } from "../SuccessMark";
import { GiveForm } from "./GiveForm";

export const metadata: Metadata = davidPage({
  title: "Give: Support David Dixon's Music and the Free Course",
  description:
    "The music and the Kingdom Culture Academy course are free. Your gift, once or monthly, is how David keeps creating them. Every amount helps.",
  path: "/support",
});

type SearchParams = {
  thanks?: string;
  error?: string;
  session_id?: string;
  amount?: string;
  frequency?: string;
};

export default async function SupportPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { thanks, error, session_id: sessionId, amount, frequency } = await searchParams;
  if (thanks === "1") await reconcileCheckoutSession(sessionId);

  const amountNum = Number(amount);
  const initialAmount = Number.isFinite(amountNum) && amountNum >= 1 && amountNum <= 10000 ? amountNum : undefined;
  const initialFrequency = frequency === "once" ? "once" : "monthly";

  return (
    <>
      <section className={styles.hero}>
        <Breadcrumbs trail={[{ name: "Give", path: "/support" }]} />
        <p className={styles.kicker}>Give · Always optional</p>
        <h1 className={styles.title}>
          <RiseWords text="Free to you." />{" "}
          <em>
            <RiseWords text="Funded by you." start={3} />
          </em>
        </h1>
        <p className={styles.lede}>
          The music and the Kingdom Culture Academy course cost you nothing, and they never will. They do cost
          time, craft and care to make. Gifts from people like you are how they keep being made.
        </p>
      </section>

      <section id="gift" className={`${styles.section} ${styles.giftSection}`}>
        <div className={styles.split}>
          <div {...rv(0)}>
            <p className={styles.eyebrow}>Why give</p>
            <h2 className={styles.h2}>If it blessed you, pass it on.</h2>
            <p className={styles.eyebrow}>Where your gift goes</p>
            <ul className={styles.giftWhy}>
              <li>
                <strong>New songs.</strong> The writing, recording and mixing behind each album
              </li>
              <li>
                <strong>Keeping it free.</strong> The hosting and downloads that let anyone listen or take the
                course at no cost
              </li>
              <li>
                <strong>New lessons.</strong> More courses for the Kingdom Culture Academy
              </li>
            </ul>
            <p className={styles.eyebrow}>Why it matters</p>
            <ul className={styles.giftWhy}>
              <li>Keeps every album and every lesson free for the next person</li>
              <li>Helps David write, record and share new songs and lessons</li>
              <li>Monthly gifts let him plan ahead, even a small one makes a real difference</li>
              <li>Any amount, from $1, with a receipt emailed to you</li>
            </ul>
            <p className={styles.fine}>
              Questions about a gift? Use the <Link href="/contact">contact page</Link>.
            </p>
          </div>
          <div {...rv(1)}>
            {thanks === "1" ? (
              <div className={styles.thanks} role="status">
                <SuccessMark />
                <h2>Thank you for your generosity</h2>
                <p>
                  Your gift is received and it will be put to work. A receipt from Stripe is on its way to your
                  inbox.
                </p>
              </div>
            ) : (
              <>
                {error === "cancelled" ? (
                  <p className={styles.notice}>
                    Checkout was cancelled. No gift was charged. You can try again below.
                  </p>
                ) : null}
                <GiveForm initialAmount={initialAmount} initialFrequency={initialFrequency} />
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
