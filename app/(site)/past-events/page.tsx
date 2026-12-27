import type { Metadata } from "next";
import Link from "next/link";
import { rv } from "@/lib/reveal";
import { davidPage } from "@/lib/seo";
import styles from "../site.module.css";
import { RiseWords } from "../RiseWords";
import { TESTIMONIALS } from "@/lib/testimonials";
import { CLIENTS, TOUR } from "@/lib/clients";
import { Breadcrumbs } from "../Breadcrumbs";

const TITLE = "Clients & Past Events | David Dixon Keynote Speaker";
const DESCRIPTION =
  "Organisations and events David Dixon has performed for, including corporate conferences, world conventions, sporting events and Washington, D.C. gatherings.";

export const metadata: Metadata = davidPage({
  title: TITLE,
  description: DESCRIPTION,
  path: "/past-events",
});



export default function ClientsPage() {
  return (
    <>
      <section className={styles.hero} data-sky="teal" data-art="tour">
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
          <a href="https://www.youtube.com/@DavidDixon7" target="_blank" rel="noopener noreferrer" className={styles.ghost}>
            Watch David on YouTube
          </a>
        </div>
        <ul className={styles.tour} aria-label="Performance highlights">
          {TOUR.map((t) => (
            <li key={t.what}>
              <span>{t.when}</span>
              <strong>{t.what}</strong>
              <em>{t.where}</em>
            </li>
          ))}
        </ul>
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
