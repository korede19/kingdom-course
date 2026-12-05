"use client";

import { useActionState, useState } from "react";
import { submitMusicGiftAction } from "@/actions/donations";
import type { DonationState } from "@/actions/donations";
import styles from "../site.module.css";

const PRESETS = [10, 25, 50, 100];

export function GiftForm() {
  const [state, formAction, pending] = useActionState<DonationState, FormData>(
    submitMusicGiftAction,
    null,
  );
  const [amount, setAmount] = useState<number>(25);
  const [custom, setCustom] = useState("");

  const value = custom !== "" ? custom : String(amount);

  return (
    <form action={formAction} className={styles.giftForm}>
      <input type="hidden" name="amount" value={value} />

      <fieldset className={styles.amounts}>
        <legend className={styles.srOnly}>Gift amount in US dollars</legend>
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            className={
              custom === "" && amount === p ? styles.amountOn : styles.amount
            }
            aria-pressed={custom === "" && amount === p}
            onClick={() => {
              setAmount(p);
              setCustom("");
            }}
          >
            ${p}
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
          <label htmlFor="gift-name">Your name</label>
          <input
            id="gift-name"
            name="name"
            required
            maxLength={120}
            autoComplete="name"
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="gift-email">Email (for your receipt)</label>
          <input
            id="gift-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
          />
        </div>
      </div>

      {state?.error ? (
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
          {pending ? "Opening secure checkout…" : "Give securely →"}
        </button>
        <p className={styles.fine}>
          Card payment through Stripe. Entirely optional. Every download is
          free.
        </p>
      </div>
    </form>
  );
}
