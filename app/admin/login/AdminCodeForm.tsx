"use client";

import { useActionState } from "react";
import { adminLogoutAction, adminVerifyCodeAction, type AdminAuthState } from "@/actions/admin-auth";
import { LogoMark } from "@/components/Logo";
import { Icon } from "@/components/Icon";
import styles from "./AdminLoginForm.module.css";

/** Second step of the admin sign-in. */
export function AdminCodeForm() {
  const [state, formAction, isPending] = useActionState<AdminAuthState, FormData>(adminVerifyCodeAction, null);

  return (
    <div className={styles.card}>
      <div className={styles.badge}>
        <LogoMark size={44} color="var(--color-green)" />
      </div>
      <h1 className={styles.heading}>Enter your code</h1>
      <p className={styles.subheading}>
        Open your authenticator app and type the 6-digit code for Kingdom Culture Academy. Lost your phone? Use one of
        your recovery codes instead.
      </p>

      <form action={formAction}>
        <label className={styles.label} htmlFor="admin-code">
          Code
        </label>
        <div className={styles.inputWrap}>
          <span className={styles.inputIcon}>
            <Icon name="lock" size={16} color="#8FA69E" />
          </span>
          <input
            id="admin-code"
            name="code"
            type="text"
            inputMode="text"
            autoComplete="one-time-code"
            placeholder="123456"
            className={styles.input}
            style={{ letterSpacing: "0.2em" }}
            required
            autoFocus
          />
        </div>

        {state?.error ? (
          <div className={styles.error} role="alert">
            {state.error}
          </div>
        ) : null}

        <button type="submit" className={styles.submit} disabled={isPending}>
          {isPending ? "Checking…" : "Verify"}
        </button>
      </form>

      <form action={adminLogoutAction}>
        <button
          type="submit"
          style={{ marginTop: 14, background: "none", border: "none", color: "var(--color-text-muted)", textDecoration: "underline", cursor: "pointer", fontSize: 14 }}
        >
          Start over
        </button>
      </form>
    </div>
  );
}
