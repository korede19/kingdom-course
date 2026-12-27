import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page Not Found · David Dixon" };

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.sun} aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.figure} src="/images/david/silhouette.svg" alt="" width={2400} height={1596} />
      <div className={styles.text}>
        <h1 className={styles.title}>This page isn&rsquo;t on the program.</h1>
        <p className={styles.lede}>It may have moved, or the link may be wrong.</p>
        <Link href="/" className={styles.button}>
          Back to the home page
        </Link>
      </div>
    </main>
  );
}
