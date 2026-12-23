import type { Metadata } from "next";
import Link from "next/link";
import styles from "../legal.module.css";

export const metadata: Metadata = { title: "Terms of Service · David Dixon" };

const LAST_UPDATED = "December 23, 2026";

export default function TermsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <Link href="/" className={styles.backLink}>
          ← Back
        </Link>
        <div className={styles.card}>
          <div className={styles.brand}>David Dixon · Keynote Concert</div>
          <h1 className={styles.title}>Terms of Service</h1>
          <p className={styles.updated}>Last updated {LAST_UPDATED}</p>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>1. Acceptance of terms</h2>
            <p>
              By using this site you agree to these Terms of Service. If you do not agree, please do not use the
              site.
            </p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>2. Booking requests</h2>
            <p>
              Sending a booking request does not create a booking. A booking is confirmed only when David
              Dixon and you agree the date, fee and details in writing.
            </p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>3. Music</h2>
            <p>
              The albums on the Music page are free to download for your personal use. Please do not resell them
              or upload them elsewhere without permission. All music and recordings remain the property of David
              Dixon and the respective rights holders.
            </p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>4. Gifts</h2>
            <p>
              Gifts are voluntary and are processed by Stripe. A monthly gift continues until you cancel it.
              Gifts support David&apos;s music and ministry work and are not tax-deductible unless we tell you
              otherwise in writing. To cancel or ask about a gift, contact us.
            </p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>5. Acceptable use</h2>
            <ul>
              <li>Do not misuse the forms, send spam, or try to disrupt or gain unauthorised access to the site.</li>
              <li>Do not copy the site&apos;s content for commercial use without permission.</li>
            </ul>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>6. Intellectual property</h2>
            <p>
              The text, photographs, logos and recordings on this site belong to David Dixon or are used with
              permission, and may not be reproduced without permission.
            </p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>7. Disclaimer</h2>
            <p>
              The site is provided &quot;as is&quot; without warranties of any kind. We are not liable for
              indirect or incidental damages arising from your use of the site.
            </p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>8. Changes to these terms</h2>
            <p>
              We may update these terms from time to time. Continued use of the site after a change means you
              accept the updated terms.
            </p>
          </div>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>9. Contact</h2>
            <p>
              Questions? Use the <Link href="/contact">contact page</Link> and we will reply within a reasonable time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
