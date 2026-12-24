import "server-only";
import type Stripe from "stripe";
import { prisma } from "@/lib/db";
import { getStripe } from "@/lib/stripe";
import { sendAdminNoticeEmail, sendDonationThankYouEmail } from "@/lib/email";
import { STRIPE_APP } from "@/lib/constants";
import { Prisma } from "@prisma/client";

/**
 * The Kingdom Culture Academy shares this Stripe account, and each site's webhook receives every event.
 * Only payments tagged for this site (metadata.app) are handled here.
 */
export function isOwnPayment(metadata: Record<string, string> | null | undefined): boolean {
  return metadata?.app === STRIPE_APP;
}

/**
 * Fulfilment can run twice for one payment (the webhook and the success page both call it), so emails
 * go out only for the run that actually created the record. A duplicate hits the unique key and is skipped.
 */
async function createOnce<T>(create: () => Promise<T>): Promise<T | null> {
  try {
    return await create();
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") return null;
    throw err;
  }
}

function inBackground(label: string, work: Promise<void>): void {
  work.catch((err: unknown) => console.error(`[Email] ${label} failed:`, err));
}

const dollars = (cents: number) => `$${(cents / 100).toFixed(2)}`;

export async function fulfillCheckoutSession(session: Stripe.Checkout.Session): Promise<void> {
  if (!isOwnPayment(session.metadata)) return;
  if (session.payment_status !== "paid" && session.payment_status !== "no_payment_required") return;
  if (session.metadata?.kind !== "donation") return;

  const { name, email, frequency } = session.metadata ?? {};
  if (!name || !email || !frequency) return;

  const amountCents = session.amount_total ?? 0;
  const customerId = typeof session.customer === "string" ? session.customer : null;
  const subscriptionId = typeof session.subscription === "string" ? session.subscription : null;

  const donation = await createOnce(() =>
    prisma.donation.create({
      data: {
        name,
        email,
        amountCents,
        frequency,
        paymentStatus: "paid",
        paidAt: new Date(),
        stripeSessionId: session.id,
        stripeSubscriptionId: subscriptionId,
        stripeCustomerId: customerId,
      },
    }),
  );

  if (donation) {
    inBackground("Donation thank-you", sendDonationThankYouEmail(email, name, amountCents, frequency));
    inBackground(
      "Donation notice",
      sendAdminNoticeEmail("New gift received", "New gift received", [
        ["From", `${name} (${email})`],
        ["Amount", `${dollars(amountCents)}${frequency === "monthly" ? " a month" : ""}`],
      ]),
    );
  }
}

export async function reconcileCheckoutSession(sessionId: string | undefined): Promise<void> {
  if (!sessionId) return;
  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    await fulfillCheckoutSession(session);
  } catch (err) {
    console.error("Checkout session reconciliation failed:", err);
  }
}
