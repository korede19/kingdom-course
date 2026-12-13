"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { resetPasswordAction, type ResetPasswordState } from "@/actions/password-reset";
import { Icon } from "@/components/Icon";
import { MIN_PASSWORD_LENGTH } from "@/lib/constants";
import styles from "../login/AuthCard.module.css";

export function ResetPasswordForm({ email }: { email: string }) {
  const [state, formAction, pending] = useActionState<ResetPasswordState, FormData>(resetPasswordAction, null);
  const [showPassword, setShowPassword] = useState(false);

  if (!email) {
    return (
      <div className={styles.card}>
        <h1 className={styles.heading}>Start again</h1>
        <p className={styles.subheading}>Enter your email first and we will send you a code.</p>
        <Link
          href="/forgot-password"
          className={styles.submit}
          style={{ display: "block", textAlign: "center", textDecoration: "none" }}
        >
          Get a Code
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <form action={formAction}>
        <h1 className={styles.heading}>Enter your code</h1>
        <p className={styles.subheading}>
          If an account exists for <strong>{email}</strong>, we have emailed it a 6-digit code. It expires in 10
          minutes.
        </p>

        <input type="hidden" name="email" value={email} />

        <label className={styles.label} htmlFor="rp-code">
          6-digit code
        </label>
        <div className={styles.inputWrap}>
          <span className={styles.inputIcon}>
            <Icon name="lock" size={16} color="#8FA69E" />
          </span>
          <input
            id="rp-code"
            name="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            placeholder="123456"
            className={styles.input}
            style={{ letterSpacing: "0.3em", fontVariantNumeric: "tabular-nums" }}
            required
            autoFocus
            defaultValue={state?.code ?? ""}
          />
        </div>

        <label className={styles.label} htmlFor="rp-password">
          New Password
        </label>
        <div className={styles.inputWrap}>
          <span className={styles.inputIcon}>
            <Icon name="lock" size={16} color="#8FA69E" />
          </span>
          <input
            id="rp-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
            className={`${styles.input} ${styles.inputWithToggle}`}
            required
            minLength={MIN_PASSWORD_LENGTH}
          />
          <button
            type="button"
            className={styles.toggleButton}
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
          >
            <Icon name={showPassword ? "eyeOff" : "eye"} size={17} color="#8FA69E" />
          </button>
        </div>

        {state?.error ? (
          <div className={styles.error} role="alert">
            {state.error}
          </div>
        ) : null}

        <button type="submit" className={styles.submit} disabled={pending}>
          {pending ? "Updating…" : "Update Password"}
        </button>

        <p className={styles.legalNote}>
          Didn&apos;t get it? Check spam, or <Link href="/forgot-password">request a new code</Link>.
        </p>
      </form>
    </div>
  );
}
