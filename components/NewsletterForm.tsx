"use client";

import { useActionState, useEffect } from "react";
import { subscribeNewsletterAction, type NewsletterState } from "@/actions/newsletter";
import { track } from "@/lib/analytics";
import styles from "./NewsletterForm.module.css";

/** Email signup. `tone` picks colours for a dark or a light background. */
export function NewsletterForm({
  source,
  tone = "dark",
  heading = "Get new music and news",
  text = "A short note when there is a new album, a new event or something worth sharing. No spam, and you can leave any time.",
}: {
  source: "home" | "music";
  tone?: "dark" | "light";
  heading?: string;
  text?: string;
}) {
  const [state, formAction, pending] = useActionState<NewsletterState, FormData>(subscribeNewsletterAction, null);

  useEffect(() => {
    if (state?.success) track("Newsletter signup");
  }, [state?.success]);

  return (
    <div className={`${styles.box} ${tone === "light" ? styles.light : styles.dark}`}>
      <h3 className={styles.heading}>{heading}</h3>
      <p className={styles.text}>{text}</p>

      {state?.success ? (
        <p className={styles.success} role="status">
          {state.success}
        </p>
      ) : (
        <form action={formAction} className={styles.form}>
          <input type="hidden" name="source" value={source} />
          {/* Hidden from people; bots fill it in. */}
          <div className={styles.trap} aria-hidden="true">
            <label>
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className={styles.srOnly} htmlFor={`nl-${source}`}>
            Email address
          </label>
          <input
            id={`nl-${source}`}
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="you@example.com"
            className={styles.input}
          />
          <button type="submit" className={styles.button} disabled={pending}>
            {pending ? "Sending…" : "Subscribe"}
          </button>
        </form>
      )}

      {state?.error ? (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      ) : null}
      {!state?.success ? <p className={styles.fine}>We&apos;ll email you to confirm. Your address is never sold.</p> : null}
    </div>
  );
}
