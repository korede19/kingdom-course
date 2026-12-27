import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Staves } from "@/components/Staves";
import { rv } from "@/lib/reveal";
import { faqNode, graph, serviceNode } from "@/lib/schema";
import { SERVICES, type ServiceContent } from "@/lib/services";
import { Breadcrumbs } from "./Breadcrumbs";
import { RiseWords } from "./RiseWords";
import styles from "./site.module.css";

/** Each show keeps the artwork of its own poster from the home page. */
const ART = { "keynote-concert": "sunset", "prelude-to-success": "spotlight", "custom-songs": "staves" } as const;
const SKY = { "keynote-concert": "amber", "prelude-to-success": "clay", "custom-songs": "gold" } as const;

/** One layout for every service page, so each gets the same strong structure for visitors and search engines. */
export function ServicePage({ service: s }: { service: ServiceContent }) {
  const path = `/${s.slug}`;
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  const bookHref = `/contact?interest=${encodeURIComponent(s.interest)}`;

  return (
    <>
      <JsonLd
        data={graph(
          serviceNode({ name: s.name, description: s.metaDescription, path, serviceType: s.serviceType }),
          faqNode(s.faq),
        )}
      />

      <section className={styles.hero} data-sky={SKY[s.slug]} data-art={ART[s.slug]}>
        {s.slug === "custom-songs" ? <Staves className={styles.heroStaves} /> : null}
        <Breadcrumbs trail={[{ name: s.name, path }]} />
        <p className={styles.kicker}>{s.kicker}</p>
        <h1 className={styles.title}>
          <RiseWords text={s.h1a} /> <em><RiseWords text={s.h1b} start={s.h1a.split(" ").length} /></em>
        </h1>
        <p className={styles.lede}>{s.lede}</p>
        <div className={styles.ctaRow}>
          <Link href={bookHref} className={styles.btn}>
            Request a quote →
          </Link>
          <Link href="/past-events" className={styles.ghost}>
            See who David has performed for
          </Link>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.split}>
          <div {...rv(0)}>
            <p className={styles.eyebrow}>What it is</p>
            <h2 className={styles.h2}>{s.introHeading}</h2>
          </div>
          <div {...rv(1)}>
            <div className={styles.prose}>
              {s.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className={styles.facts}>
              {s.facts.map((f) => (
                <li key={f.label}>
                  <strong>{f.label}</strong>
                  {f.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {s.groups ? (
        <section className={`${styles.section} ${styles.sectionDeep}`}>
          <p className={styles.eyebrow} {...rv(0)}>
            {s.groups.eyebrow}
          </p>
          <h2 className={styles.h2} {...rv(1)}>
            {s.groups.heading}
          </h2>
          <div className={styles.cards}>
            {s.groups.items.map((g, i) => (
              <article key={g.title} className={styles.card} {...rv(i)}>
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {s.stories ? (
        <section className={styles.section}>
          <p className={styles.eyebrow} {...rv(0)}>
            {s.stories.eyebrow}
          </p>
          <h2 className={styles.h2} {...rv(1)}>
            {s.stories.heading}
          </h2>
          <div className={`${styles.cards} ${styles.cardsTwo}`}>
            {s.stories.items.map((it, i) => (
              <article key={it.title} className={styles.card} {...rv(i % 2)}>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className={`${styles.section} ${styles.sectionDark}`}>
        <p className={styles.eyebrow} {...rv(0)}>
          How it works
        </p>
        <h2 className={styles.h2} {...rv(1)}>
          From first message to the big day
        </h2>
        <ol className={styles.steps}>
          {s.steps.map((st, i) => (
            <li key={st.title} {...rv(i)}>
              <span className={styles.stepNum} aria-hidden="true">
                {i + 1}
              </span>
              <strong>{st.title}</strong>
              <span>{st.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section}>
        <div className={styles.split}>
          <div {...rv(0)}>
            <p className={styles.eyebrow}>Questions</p>
            <h2 className={styles.h2}>Good to know before you book</h2>
          </div>
          <div className={styles.faq} {...rv(1)}>
            {s.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDeep}`}>
        <p className={styles.eyebrow} {...rv(0)}>
          Ready when you are
        </p>
        <h2 className={styles.h2} {...rv(1)}>
          Tell us about your event
        </h2>
        <div className={styles.ctaRow} {...rv(2)}>
          <Link href={bookHref} className={`${styles.btn} ${styles.btnInk}`}>
            Request a quote →
          </Link>
        </div>
        <p className={styles.related} {...rv(3)}>
          Also see:{" "}
          {others.map((o, i) => (
            <span key={o.slug}>
              {i > 0 ? " · " : ""}
              <Link href={`/${o.slug}`}>{o.name}</Link>
            </span>
          ))}
          {" · "}
          <Link href="/past-events">Past events</Link>
        </p>
      </section>
    </>
  );
}
