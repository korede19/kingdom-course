import type { Metadata } from "next";
import Link from "next/link";
import styles from "../legal.module.css";

export const metadata: Metadata = { title: "Privacy Policy · David Dixon" };

const LAST_UPDATED = "December 23, 2026";

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <Link href="/" className={styles.backLink}>
          ← Back
        </Link>
        <div className={styles.card}>
          <div className={styles.brand}>David Dixon · Keynote Concert</div>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.updated}>Last updated {LAST_UPDATED}</p>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>1. Information we collect</h2>
            <ul>
              <li>Booking requests: the name, email, phone number, organisation, event type, number of participants, location and message you send when you ask to book David Dixon.</li>
              <li>Gifts: the name, email and amount you enter when you give, once or monthly. You do not need an account to do this.</li>
              <li>Newsletter: your email address if you subscribe, and whether and when you confirmed or unsubscribed.</li>
              <li>Basic technical data: your IP address, which we use briefly to limit repeated or abusive requests.</li>
            </ul>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>2. How we use it</h2>
            <ul>
              <li>To respond to booking requests and plan events with you.</li>
              <li>To record gifts and send a receipt and thank-you.</li>
              <li>To send our newsletter, only to people who subscribed and confirmed their address. Every newsletter email has an unsubscribe link.</li>
              <li>To keep the site secure and prevent abuse.</li>
            </ul>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>3. What we don't do</h2>
            <p>
              We do not sell your personal information. We do not run advertising trackers on this site. We
              may count visits with a privacy-friendly analytics service that does not use cookies or build
              profiles of individual visitors. We do not store full payment card numbers on our servers.
            </p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>4. Cookies</h2>
            <p>
              Visitors are not given any cookies. Administrators use a single essential cookie to sign in to the
              admin area.
            </p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>5. Data storage and security</h2>
            <p>
              Your data is stored in a managed PostgreSQL database. Administrator accounts are protected with
              two-step login. We rely on a small number of service providers to run the site: Stripe for
              payments, Resend for sending email, and our hosting and database provider. They receive only what
              they need to do their job. We take reasonable technical measures to protect your data, but no
              online service can guarantee absolute security.
            </p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>6. Your choices</h2>
            <p>
              To request a copy of your data, or to have it deleted, or to leave the newsletter, contact us and
              we will respond within a reasonable time. You can also unsubscribe from the newsletter with the
              link in any email.
            </p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>7. Children's privacy</h2>
            <p>This site is not directed at children under 13, and we do not knowingly collect data from them.</p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>8. The Kingdom Culture Academy</h2>
            <p>
              The free online course is a separate site at academy.keynoteconcert.net, with its own privacy policy.
            </p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>9. Changes to this policy</h2>
            <p>We may update this policy from time to time. We will update the date at the top when we do.</p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>10. Contact</h2>
            <p>
              Questions? Use the <Link href="/contact">contact page</Link> and we will reply within a reasonable time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
