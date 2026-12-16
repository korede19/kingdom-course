import Link from "next/link";
import styles from "./GiveBand.module.css";

const AMOUNTS = [10, 25, 50, 100];

/**
 * A full-width appeal that sits between sections: says plainly that everything is free and that gifts
 * are how it continues, then lets people pick an amount. Each amount opens /support already filled in.
 */
export function GiveBand({
  heading = "It’s free to you. It isn’t free to make.",
  body = "Every song and every lesson is yours at no cost. A gift of any size, once or every month, is how David keeps making more.",
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <section className={styles.band} aria-labelledby="give-band-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true">♥</span> Support the work
          </p>
          <h2 id="give-band-title" className={styles.title}>
            {heading}
          </h2>
          <p className={styles.body}>{body}</p>
        </div>
        <div className={styles.action}>
          <p className={styles.label}>Give monthly</p>
          <div className={styles.chips}>
            {AMOUNTS.slice(0, 3).map((a) => (
              <Link key={a} href={`/support?amount=${a}&frequency=monthly`} className={styles.chip}>
                ${a}
              </Link>
            ))}
          </div>
          <Link href="/support" className={styles.cta}>
            Give a gift <span aria-hidden="true">→</span>
          </Link>
          <p className={styles.once}>
            Prefer once? <Link href="/support?frequency=once">Give one time</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
