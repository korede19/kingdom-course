"use client";

import { useActionState } from "react";
import Link from "next/link";
import { requestPasswordResetAction, type ResetRequestState } from "@/actions/password-reset";
import { Icon } from "@/components/Icon";
import styles from "../login/AuthCard.module.css";

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState<ResetRequestState, FormData>(
    requestPasswordResetAction,
    null,
  );

  return (
    <div className={styles.card}>
      <form action={formAction}>
        <h1 className={styles.heading}>Forgot your password?</h1>
        <p className={styles.subheading}>
          Enter your email and we&apos;ll send you a 6-digit code. It expires in 10 minutes.
        </p>

        <label className={styles.label} htmlFor="fp-email">
          Email
        </label>
        <div className={styles.inputWrap}>
          <span className={styles.inputIcon}>
            <Icon name="mail" size={16} color="#8FA69E" />
          </span>
          <input
            id="fp-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={styles.input}
            required
          />
        </div>

        {state?.error ? (
          <div className={styles.error} role="alert">
            {state.error}
          </div>
        ) : null}

        <button type="submit" className={styles.submit} disabled={pending}>
          {pending ? "Sending…" : "Send Code"}
        </button>

        <p className={styles.legalNote}>
          <Link href="/login">Back to Log In</Link>
        </p>
      </form>
    </div>
  );
}
