"use client";

import { useActionState, useState } from "react";
import { submitPublicGiftAction } from "@/actions/donations";
import type { DonationState } from "@/actions/donations";
import { track } from "@/lib/analytics";
import styles from "../site.module.css";

const ONCE = [10, 25, 50, 100];
const MONTHLY = [10, 25, 50];

const CAPTIONS: Record<number, string> = {
  10: "A thank-you",
  25: "Keep it going",
  50: "Champion",
  100: "Patron",
};

type Frequency = "once" | "monthly";

export function GiveForm({
  initialAmount,
  initialFrequency,
  source = "support",
}: {
  initialAmount?: number;
  initialFrequency?: Frequency;
  source?: string;
}) {
  const [state, formAction, pending] = useActionState<DonationState, FormData>(
    submitPublicGiftAction,
    null,
  );
  const [frequency, setFrequency] = useState<Frequency>(initialFrequency ?? "monthly");
  const presets = frequency === "monthly" ? MONTHLY : ONCE;
  const startsCustom = initialAmount !== undefined && !ONCE.includes(initialAmount);
  const [amount, setAmount] = useState<number>(
    initialAmount && !startsCustom ? initialAmount : 25,
  );
  const [custom, setCustom] = useState(startsCustom ? String(initialAmount) : "");

  const value = custom !== "" ? custom : String(amount);
  const suffix = frequency === "monthly" ? " a month" : "";
  const shown = Number(value) > 0 ? `$${Number(value)}` : "";

  return (
    <form
      action={formAction}
      className={styles.giftForm}
      onSubmit={() => track("Gift started")}
    >
      <input type="hidden" name="amount" value={value} />
      <input type="hidden" name="frequency" value={frequency} />
      <input type="hidden" name="source" value={source} />

      <div className={styles.freq} role="radiogroup" aria-label="How often">
        <button
          type="button"
          role="radio"
          aria-checked={frequency === "monthly"}
          className={frequency === "monthly" ? styles.freqOn : styles.freqOff}
          onClick={() => setFrequency("monthly")}
        >
          Monthly
          <small>Most helpful</small>
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={frequency === "once"}
          className={frequency === "once" ? styles.freqOn : styles.freqOff}
          onClick={() => setFrequency("once")}
        >
          One time
          <small>Just once</small>
        </button>
      </div>

      <fieldset className={styles.amounts}>
        <legend className={styles.srOnly}>Gift amount in US dollars</legend>
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            className={custom === "" && amount === p ? styles.amountOn : styles.amount}
            aria-pressed={custom === "" && amount === p}
            onClick={() => {
              setAmount(p);
              setCustom("");
            }}
          >
            ${p}
            <small>{CAPTIONS[p]}</small>
          </button>
        ))}
        <label className={styles.customAmount}>
          <span>$</span>
          <input
            type="number"
            inputMode="decimal"
            min={1}
            max={10000}
            step="1"
            placeholder="Other"
            aria-label="Other amount in US dollars"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
          />
        </label>
      </fieldset>

      <div className={styles.giftFields}>
        <div className={styles.field}>
          <label htmlFor="support-name">Your name</label>
          <input id="support-name" name="name" required maxLength={120} autoComplete="name" />
        </div>
        <div className={styles.field}>
          <label htmlFor="support-email">Email (for your receipt)</label>
          <input id="support-email" name="email" type="email" required maxLength={200} autoComplete="email" />
        </div>
      </div>

      {state?.error ? (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      ) : null}

      <div className={styles.submitRow}>
        <button type="submit" className={`${styles.btn} ${styles.btnInk}`} disabled={pending}>
          {pending
            ? "Opening secure checkout…"
            : shown
              ? `Give ${shown}${suffix} →`
              : "Give securely →"}
        </button>
        <p className={styles.fine}>
          Secure card payment through Stripe.
          {frequency === "monthly" ? " Cancel any time." : ""} A receipt is emailed to you.
        </p>
      </div>
    </form>
  );
}
