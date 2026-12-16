import type { Metadata } from "next";
import { SERVICES } from "@/lib/services";
import { CLIENTS, HIGHLIGHTS } from "@/lib/clients";
import { TESTIMONIALS } from "@/lib/testimonials";
import { PHONE, APP_URL } from "@/lib/site";
import { PrintButton } from "@/components/PrintButton";
import styles from "../site.module.css";

export const metadata: Metadata = {
  title: "Speaker One-Sheet | David Dixon",
  description: "A one-page summary of David Dixon's keynote concert, stage show and custom songs, to share with your team.",
  alternates: { canonical: "/speaker-sheet" },
};

/** A printable summary an event planner can save as a PDF and pass to colleagues. */
export default function SpeakerSheetPage() {
  return (
    <section className={`${styles.section} ${styles.sheet}`}>
      <div className={styles.sheetTop}>
        <div>
          <p className={styles.eyebrow}>Speaker one-sheet</p>
          <h1 className={styles.sheetTitle}>David Dixon</h1>
          <p className={styles.sheetSub}>The SingInspirationalist · Keynote speaker, singer, songwriter and author</p>
        </div>
        <PrintButton className={`${styles.btn} ${styles.btnInk} ${styles.noPrint}`} />
      </div>

      <h2 className={styles.sheetH}>What David offers</h2>
      <ul className={styles.sheetServices}>
        {SERVICES.map((s) => (
          <li key={s.slug}>
            <strong>{s.name}</strong>
            <span>{s.lede}</span>
          </li>
        ))}
      </ul>

      <h2 className={styles.sheetH}>Trusted by</h2>
      <p className={styles.sheetClients}>{CLIENTS.join(" · ")}</p>

      <h2 className={styles.sheetH}>Highlights</h2>
      <ul className={styles.sheetList}>
        {HIGHLIGHTS.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <h2 className={styles.sheetH}>In their words</h2>
      <ul className={styles.sheetQuotes}>
        {TESTIMONIALS.map((t) => (
          <li key={t.by}>
            “{t.quote.replace(/^[“"]|[”"]$/g, "")}” <span>{t.by}, {t.role}</span>
          </li>
        ))}
      </ul>

      <h2 className={styles.sheetH}>Book David</h2>
      <p className={styles.sheetContact}>
        Every event is different, so pricing is a custom quote. Tell us about your audience and goals.
        <br />
        <strong>{PHONE.display}</strong> · {APP_URL.replace(/^https?:\/\//, "")}/contact
      </p>
    </section>
  );
}
