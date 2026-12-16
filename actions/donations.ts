"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { getStripe, getAppUrl } from "@/lib/stripe";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const donationSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name and email."),
  email: z.string().trim().min(1, "Please enter your name and email.").pipe(z.email("Enter a valid email address.")),
  amount: z.number().positive("Please choose or enter a gift amount."),
  frequency: z.enum(["once", "monthly"]),
});

export type DonationState = { error: string } | null;

/**
 * No Donation row is created here — only once Stripe confirms the payment (webhook),
 * for a one-time gift, or once the first invoice on the subscription is paid, for a
 * monthly gift. That keeps an abandoned Stripe checkout from ever leaving a stray
 * "pending" gift behind.
 */
export async function submitDonationAction(
  _prevState: DonationState,
  formData: FormData,
): Promise<DonationState> {
  const user = await requireUser();

  const amountRaw = formData.get("amount");
  const parsed = donationSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    amount: typeof amountRaw === "string" ? Number(amountRaw) : NaN,
    frequency: formData.get("frequency"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check your gift details." };
  }

  const { name, email, amount, frequency } = parsed.data;
  const amountCents = Math.round(amount * 100);
  const appUrl = getAppUrl();
  const metadata = { kind: "donation", userId: user.id, name, email, frequency };

  const session =
    frequency === "monthly"
      ? await getStripe().checkout.sessions.create({
          mode: "subscription",
          payment_method_types: ["card"],
          customer_email: email,
          line_items: [
            {
              quantity: 1,
              price_data: {
                currency: "usd",
                unit_amount: amountCents,
                recurring: { interval: "month" },
                product_data: { name: "Kingdom Culture Academy — Monthly Gift" },
              },
            },
          ],
          metadata,
          subscription_data: { metadata },
          success_url: `${appUrl}/give?thanks=1&session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${appUrl}/give?error=cancelled`,
        })
      : await getStripe().checkout.sessions.create({
          mode: "payment",
          payment_method_types: ["card"],
          customer_email: email,
          line_items: [
            {
              quantity: 1,
              price_data: {
                currency: "usd",
                unit_amount: amountCents,
                product_data: { name: "Kingdom Culture Academy — Gift" },
              },
            },
          ],
          metadata,
          success_url: `${appUrl}/give?thanks=1&session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${appUrl}/give?error=cancelled`,
        });

  if (!session.url) {
    throw new Error("Stripe did not return a checkout URL.");
  }

  redirect(session.url);
}

const SOURCES = ["music", "home", "support", "course", "keynote"] as const;

const publicGiftSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name and email.").max(120),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your name and email.")
    .pipe(z.email("Enter a valid email address.")),
  amount: z
    .number()
    .min(1, "Please choose or enter a gift of at least $1.")
    .max(10000, "For gifts over $10,000 please contact us directly."),
  frequency: z.enum(["once", "monthly"]),
  source: z.enum(SOURCES),
});

/**
 * Public gift, no account needed: a one-time gift or a monthly one. Same Stripe flow and webhook as
 * /give (the Donation row is only created once Stripe confirms payment, or the first invoice on a
 * subscription is paid); userId is simply absent. `source` records which page the gift came from.
 */
export async function submitPublicGiftAction(
  _prev: DonationState,
  formData: FormData,
): Promise<DonationState> {
  const amountRaw = formData.get("amount");
  const parsed = publicGiftSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    amount:
      typeof amountRaw === "string" && amountRaw.trim() !== ""
        ? Number(amountRaw)
        : NaN,
    frequency: formData.get("frequency") === "monthly" ? "monthly" : "once",
    source: formData.get("source") || "support",
  });
  if (!parsed.success) {
    return {
      error:
        parsed.error.issues[0]?.message ?? "Please check your gift details.",
    };
  }

  const ip = await getClientIp();
  const rate = checkRateLimit(`music-gift:${ip}`, 10, 60 * 60 * 1000);
  if (!rate.ok)
    return {
      error: "Too many attempts from this connection. Please try again later.",
    };

  const { name, email, amount, frequency, source } = parsed.data;
  const appUrl = getAppUrl();
  const unitAmount = Math.round(amount * 100);
  const metadata = { kind: "donation", name, email, frequency, source };
  const back =
    source === "music"
      ? { ok: `${appUrl}/music?thanks=1&session_id={CHECKOUT_SESSION_ID}#gift`, no: `${appUrl}/music?error=cancelled#gift` }
      : { ok: `${appUrl}/support?thanks=1&session_id={CHECKOUT_SESSION_ID}`, no: `${appUrl}/support?error=cancelled` };

  // Only the Stripe call is guarded: redirect() works by throwing, so it must stay outside the try.
  let checkoutUrl: string | null = null;
  try {
    const session =
      frequency === "monthly"
        ? await getStripe().checkout.sessions.create({
            mode: "subscription",
            payment_method_types: ["card"],
            customer_email: email,
            line_items: [
              {
                quantity: 1,
                price_data: {
                  currency: "usd",
                  unit_amount: unitAmount,
                  recurring: { interval: "month" },
                  product_data: { name: "David Dixon: Monthly Gift" },
                },
              },
            ],
            metadata,
            subscription_data: { metadata },
            success_url: back.ok,
            cancel_url: back.no,
          })
        : await getStripe().checkout.sessions.create({
            mode: "payment",
            payment_method_types: ["card"],
            customer_email: email,
            line_items: [
              {
                quantity: 1,
                price_data: {
                  currency: "usd",
                  unit_amount: unitAmount,
                  product_data: { name: "David Dixon: Gift" },
                },
              },
            ],
            metadata,
            success_url: back.ok,
            cancel_url: back.no,
          });
    checkoutUrl = session.url;
  } catch (err) {
    console.error("[Public gift] Could not create Stripe checkout:", err);
  }

  if (!checkoutUrl) {
    return {
      error:
        "We couldn't open secure checkout just now. Nothing was charged. Please try again in a moment.",
    };
  }
  redirect(checkoutUrl);
}

/** The /music gift form: a one-time gift from the music page. */
export async function submitMusicGiftAction(
  prev: DonationState,
  formData: FormData,
): Promise<DonationState> {
  formData.set("frequency", "once");
  formData.set("source", "music");
  return submitPublicGiftAction(prev, formData);
}
