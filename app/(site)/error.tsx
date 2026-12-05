"use client";

import Link from "next/link";
import styles from "./site.module.css";

/** Friendly error screen for the public pages (the app-wide one talks about a dashboard visitors do not have). */
export default function SiteError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className={styles.hero}>
      <p className={styles.kicker}>Something went wrong</p>
      <h1 className={styles.title}>
        We hit a snag <em>loading this page.</em>
      </h1>
      <p className={styles.lede}>
        It isn’t you. Please try again, or head back to the front page.
      </p>
      <div className={styles.ctaRow}>
        <button type="button" className={styles.btn} onClick={reset}>
          Try again
        </button>
        <Link href="/" className={styles.ghost}>
          Back to the home page
        </Link>
      </div>
    </section>
  );
}
