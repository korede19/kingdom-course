"use client";

import { useActionState } from "react";
import { confirmNewsletterAction, unsubscribeNewsletterAction, type ConfirmState } from "@/actions/newsletter";

/** One button instead of acting on page load, so email security scanners that open links can't confirm or unsubscribe anyone. */
export function ConfirmForm({ id, token, mode }: { id: string; token: string; mode: "confirm" | "unsubscribe" }) {
  const [state, formAction, pending] = useActionState<ConfirmState, FormData>(
    mode === "confirm" ? confirmNewsletterAction : unsubscribeNewsletterAction,
    null,
  );

  if (state?.done === "confirmed") return <p role="status"><strong>You&apos;re on the list.</strong> Thank you!</p>;
  if (state?.done === "unsubscribed") return <p role="status"><strong>You&apos;ve been unsubscribed.</strong> We won&apos;t email you again.</p>;

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="t" value={token} />
      {state?.error ? <p role="alert" style={{ color: "#a3261a", fontWeight: 600 }}>{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        style={{ padding: "14px 28px", borderRadius: 999, border: 0, background: "#0b2622", color: "#f2c99b", font: "inherit", fontWeight: 700, cursor: "pointer" }}
      >
        {pending ? "One moment…" : mode === "confirm" ? "Yes, confirm my email" : "Yes, unsubscribe me"}
      </button>
    </form>
  );
}
