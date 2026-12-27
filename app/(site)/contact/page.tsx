import type { Metadata } from "next";
import { BOOKING_INTERESTS } from "@/lib/booking";
import { rv } from "@/lib/reveal";
import { PHONE } from "@/lib/site";
import { davidPage } from "@/lib/seo";
import styles from "../site.module.css";
import { RiseWords } from "../RiseWords";
import { Breadcrumbs } from "../Breadcrumbs";
import { ContactForm } from "./ContactForm";

const TITLE =
  "Book David Dixon | Speaker, Singer & Custom Songs";
const DESCRIPTION =
  "Book David Dixon for your conference, corporate event or church gathering. Tell us about your event and we’ll reply with a custom quote in two working days.";

export const metadata: Metadata = davidPage({
  title: TITLE,
  description: DESCRIPTION,
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const { interest } = await searchParams;
  const defaultInterest = BOOKING_INTERESTS.find((i) => i === interest);

  return (
    <>
      <section className={styles.hero} data-sky="amber" data-art="band">
        <Breadcrumbs trail={[{ name: "Book David", path: "/contact" }]} />
        <h1 className={styles.title}>
          <RiseWords text="Let’s plan an event" />{" "}
          <em>
            <RiseWords text="your people will remember." start={4} />
          </em>
        </h1>
        <p className={styles.lede}>
          For companies, conferences, churches and ministries. Share a few
          details and we’ll come back with ideas and a custom quote.
        </p>
      </section>

      <section className={`${styles.section} ${styles.bookSection}`}>
        <div className={styles.formWrap}>
          <div className={styles.aside}>
            <p className={styles.eyebrow} {...rv(0)}>
              What happens next
            </p>
            <p {...rv(1)}>
              <strong>1. You tell us about the event.</strong> Date, audience,
              and what you hope people walk away with.
            </p>
            <p {...rv(2)}>
              <strong>2. We reply within two working days</strong> to talk
              through the format and fit.
            </p>
            <p {...rv(3)}>
              <strong>3. You get a custom proposal.</strong> Keynote, concert,
              stage show, or a mix, shaped around your audience.
            </p>
            <p {...rv(4)}>
              <strong>Prefer to talk?</strong> Call{" "}
              <a href={`tel:${PHONE.tel}`}>{PHONE.display}</a>.
            </p>
          </div>
          <ContactForm defaultInterest={defaultInterest} />
        </div>
      </section>
    </>
  );
}
