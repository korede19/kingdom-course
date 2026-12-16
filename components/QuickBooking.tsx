"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import { submitBookingAction, type BookingState } from "@/actions/booking";
import { BOOKING_EVENT_TYPES } from "@/lib/booking";
import { track } from "@/lib/analytics";
import styles from "./QuickBooking.module.css";

/** A short enquiry for the home page. It uses the same action as the full /contact form. */
export function QuickBooking({ defaultType }: { defaultType?: string }) {
  const [state, formAction, pending] = useActionState<BookingState, FormData>(submitBookingAction, null);
  const sent = Boolean(state && "success" in state);

  useEffect(() => {
    if (sent) track("Booking request");
  }, [sent]);

  if (state && "success" in state) {
    return (
      <div className={styles.card} role="status">
        <h3 className={styles.thanksTitle}>Thank you. We’ve got your request.</h3>
        <p className={styles.note}>
          A confirmation is on its way to your inbox. David’s team will reply within two working days to talk
          through your event.
        </p>
        <ol className={styles.steps}>
          <li>We reply within two working days.</li>
          <li>You receive a custom proposal and quote.</li>
          <li>Meanwhile, share the one-sheet with your team.</li>
        </ol>
        <Link href="/speaker-sheet" className={styles.submit}>
          Open the speaker one-sheet
        </Link>
      </div>
    );
  }

  const v = state?.values;

  return (
    <form action={formAction} className={styles.card}>
      <h3 className={styles.title}>Request a quote</h3>
      <p className={styles.note}>A few quick details. We reply within two working days.</p>

      <div className={styles.honey} aria-hidden="true">
        <label htmlFor="qb-website">Leave this field empty</label>
        <input id="qb-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="quick" value="1" />

      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="qb-name">Your name</label>
          <input id="qb-name" name="name" required maxLength={120} autoComplete="name" defaultValue={v?.name} />
        </div>
        <div className={styles.field}>
          <label htmlFor="qb-email">Email</label>
          <input id="qb-email" name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={v?.email} />
        </div>
        <div className={styles.field}>
          <label htmlFor="qb-phone">Phone</label>
          <input id="qb-phone" name="phone" type="tel" required maxLength={40} autoComplete="tel" defaultValue={v?.phone} />
        </div>
        <div className={styles.field}>
          <label htmlFor="qb-type">Type of event</label>
          <select id="qb-type" name="eventType" required defaultValue={v?.eventType ?? defaultType ?? ""}>
            <option value="" disabled>
              Choose one
            </option>
            {BOOKING_EVENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="qb-message">Date, place and what you have in mind</label>
        <textarea id="qb-message" name="message" rows={3} maxLength={2000} defaultValue={v?.message} />
      </div>

      {state && "error" in state ? (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      ) : null}

      <button type="submit" className={styles.submit} disabled={pending}>
        {pending ? "Sending…" : "Send my request →"}
      </button>
      <p className={styles.fine}>
        Want to add more detail? Use the <Link href="/contact">full booking form</Link>.
      </p>
    </form>
  );
}
