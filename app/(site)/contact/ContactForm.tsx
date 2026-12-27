"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import { submitBookingAction, type BookingState } from "@/actions/booking";
import { BOOKING_EVENT_TYPES, BOOKING_INTERESTS } from "@/lib/booking";
import { rv } from "@/lib/reveal";
import { track } from "@/lib/analytics";
import styles from "../site.module.css";
import { SuccessMark } from "../SuccessMark";

export function ContactForm({ defaultInterest }: { defaultInterest?: string }) {
  const [state, formAction, pending] = useActionState<BookingState, FormData>(
    submitBookingAction,
    null,
  );

  const sent = Boolean(state && "success" in state);
  useEffect(() => {
    if (sent) track("Booking request");
  }, [sent]);

  if (state && "success" in state) {
    return (
      <div className={styles.thanks} role="status">
        <SuccessMark />
        <h2>Thank you. We’ve got your request.</h2>
        <p>
          A confirmation is on its way to your inbox. David’s team reads every
          request personally and will reply within two working days to talk
          through your event.
        </p>
        <ol className={styles.nextSteps}>
          <li>
            <strong>Within two working days:</strong> David’s team replies to talk through your event.
          </li>
          <li>
            <strong>Then:</strong> you receive a custom proposal and quote.
          </li>
          <li>
            <strong>Meanwhile:</strong> share the one-sheet with your team, or listen to David’s music.
          </li>
        </ol>
        <div className={styles.nextActions}>
          <Link href="/speaker-sheet" className={`${styles.btn} ${styles.btnInk}`}>
            Open the speaker one-sheet
          </Link>
          <Link href="/music" className={styles.nextLink}>
            Listen to the music →
          </Link>
        </div>
      </div>
    );
  }

  const v = state?.values;

  return (
    <form action={formAction} className={styles.form} {...rv(0, "group")}>
      <div className={styles.honey} aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="name">Your name</label>
        <input
          id="name"
          name="name"
          required
          maxLength={120}
          autoComplete="name"
          defaultValue={v?.name}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          defaultValue={v?.email}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="eventType">Type of event</label>
        <select
          id="eventType"
          name="eventType"
          required
          defaultValue={v?.eventType || ""}
        >
          <option value="" disabled>
            Choose one
          </option>
          {BOOKING_EVENT_TYPES.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="eventDate">Event date or month</label>
        <input
          id="eventDate"
          name="eventDate"
          required
          maxLength={80}
          placeholder="e.g. 14 June, or not sure yet"
          defaultValue={v?.eventDate}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="interest">I’m interested in</label>
        <select
          id="interest"
          name="interest"
          required
          defaultValue={v?.interest || defaultInterest || ""}
        >
          <option value="" disabled>
            Choose one
          </option>
          {BOOKING_INTERESTS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="location">Location (optional)</label>
        <input
          id="location"
          name="location"
          maxLength={200}
          placeholder="City, state or country"
          defaultValue={v?.location}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="participants">Number of participants (optional)</label>
        <input
          id="participants"
          name="participants"
          maxLength={40}
          inputMode="numeric"
          placeholder="e.g. 150"
          defaultValue={v?.participants}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="phone">Phone (optional)</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          maxLength={40}
          autoComplete="tel"
          defaultValue={v?.phone}
        />
      </div>
      <div className={`${styles.field} ${styles.fieldFull}`}>
        <label htmlFor="organization">Company or organisation (optional)</label>
        <input
          id="organization"
          name="organization"
          maxLength={160}
          autoComplete="organization"
          defaultValue={v?.organization}
        />
      </div>
      <div className={`${styles.field} ${styles.fieldFull}`}>
        <label htmlFor="message">
          Anything else we should know? (optional)
        </label>
        <textarea
          id="message"
          name="message"
          maxLength={2000}
          defaultValue={v?.message}
        />
      </div>

      {state && "error" in state ? (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      ) : null}

      <div className={styles.submitRow}>
        <button
          type="submit"
          className={`${styles.btn} ${styles.btnInk}`}
          disabled={pending}
        >
          {pending ? "Sending…" : "Send booking request →"}
        </button>
        <p className={styles.fine}>
          No prices are listed because every event is different. We reply with a
          quote.
        </p>
      </div>
    </form>
  );
}
