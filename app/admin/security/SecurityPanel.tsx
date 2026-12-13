"use client";

import { useActionState } from "react";
import Link from "next/link";
import {
  enableTwoStepAction,
  regenerateRecoveryCodesAction,
  type SecurityState,
} from "@/actions/admin-security";
import styles from "./page.module.css";

function Codes({ codes }: { codes: string[] }) {
  return (
    <>
      <p className={styles.warn}>
        <strong>Save these recovery codes now.</strong> Each one works once if you lose your phone. They are shown only
        this one time, so store them somewhere safe (a password manager, or printed).
      </p>
      <ul className={styles.codes}>
        {codes.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </>
  );
}

function CodeField({ id }: { id: string }) {
  return (
    <>
      <label className={styles.label} htmlFor={id}>
        6-digit code from your app
      </label>
      <input
        id={id}
        name="code"
        className={styles.input}
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9 ]{6,7}"
        maxLength={7}
        placeholder="123456"
        required
      />
    </>
  );
}

export function SecurityPanel({
  enabled,
  qr,
  secret,
  remaining,
}: {
  enabled: boolean;
  qr: string;
  secret: string;
  remaining: number;
}) {
  const [enableState, enableAction, enabling] = useActionState<SecurityState, FormData>(enableTwoStepAction, null);
  const [regenState, regenAction, regenerating] = useActionState<SecurityState, FormData>(
    regenerateRecoveryCodesAction,
    null,
  );

  if (enableState?.codes) {
    return (
      <>
        <p className={styles.text}>Two-step login is now on. From your next sign-in you will need a code.</p>
        <Codes codes={enableState.codes} />
        <Link href="/admin" className={styles.submit} style={{ display: "block", textAlign: "center", textDecoration: "none" }}>
          I&apos;ve saved them, continue
        </Link>
      </>
    );
  }

  if (!enabled) {
    return (
      <>
        <p className={styles.text}>
          Two-step login protects the admin area even if your password leaks. It takes a minute and is required to use
          the admin dashboard.
        </p>
        <ol className={styles.steps}>
          <li>Install an authenticator app (Google Authenticator, Microsoft Authenticator, Authy or 1Password).</li>
          <li>Scan this code in the app, or type the key under it.</li>
          <li>Enter the 6-digit code the app shows.</li>
        </ol>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={qr} width={220} height={220} alt="QR code to add this account to your authenticator app" className={styles.qr} />
        <code className={styles.key}>{secret}</code>
        <form action={enableAction}>
          <CodeField id="setup-code" />
          {enableState?.error ? (
            <div className={styles.error} role="alert">
              {enableState.error}
            </div>
          ) : null}
          <button type="submit" className={styles.submit} disabled={enabling}>
            {enabling ? "Checking…" : "Turn on two-step login"}
          </button>
        </form>
      </>
    );
  }

  return (
    <>
      <p className={styles.text}>
        Signing in needs your password and a code from your authenticator app. You have <strong>{remaining}</strong>{" "}
        unused recovery {remaining === 1 ? "code" : "codes"}.
      </p>
      <div className={styles.secondary}>
        <h2 style={{ fontSize: 17, margin: "0 0 8px" }}>Get new recovery codes</h2>
        <p className={styles.text}>This replaces all your old recovery codes.</p>
        {regenState?.codes ? (
          <Codes codes={regenState.codes} />
        ) : (
          <form action={regenAction}>
            <CodeField id="regen-code" />
            {regenState?.error ? (
              <div className={styles.error} role="alert">
                {regenState.error}
              </div>
            ) : null}
            <button type="submit" className={styles.submit} disabled={regenerating}>
              {regenerating ? "Checking…" : "Generate new codes"}
            </button>
          </form>
        )}
      </div>
    </>
  );
}
