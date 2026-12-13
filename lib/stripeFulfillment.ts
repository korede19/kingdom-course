import "server-only";
import type Stripe from "stripe";
import { prisma } from "@/lib/db";
import { getStripe } from "@/lib/stripe";
import { getProduct } from "@/lib/products";
import { computeOrderItems } from "@/lib/orders";
import {
  sendAdminNoticeEmail,
  sendDonationThankYouEmail,
  sendOrderConfirmationEmail,
  sendPassportPaidEmail,
} from "@/lib/email";
import { Prisma } from "@prisma/client";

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
  const kind = session.metadata?.kind;
  if (session.payment_status !== "paid" && session.payment_status !== "no_payment_required") return;

  if (kind === "shop") {
    const userId = session.metadata?.userId;
    const cartJson = session.metadata?.cart;
    if (!userId || !cartJson) return;

    const cartItems = JSON.parse(cartJson) as { productId: string; quantity: number }[];
    const { items, totalCents } = computeOrderItems(cartItems, getProduct);
    if (items.length === 0) return;

    const order = await createOnce(() =>
      prisma.order.create({
        data: {
          userId,
          totalCents,
          paymentStatus: "paid",
          paidAt: new Date(),
          stripeSessionId: session.id,
          items: { create: items },
        },
        include: { user: true },
      }),
    );

    await prisma.cartItem.deleteMany({ where: { userId } });

    if (order) {
      inBackground("Order receipt", sendOrderConfirmationEmail(order.user.email, order.user.name, items, totalCents));
      inBackground(
        "Order notice",
        sendAdminNoticeEmail("New shop order", "New shop order", [
          ["Customer", `${order.user.name} (${order.user.email})`],
          ["Items", items.map((i) => `${i.name} × ${i.quantity}`).join(", ")],
          ["Total", dollars(totalCents)],
        ]),
      );
    }
    return;
  }

  if (kind === "passport") {
    const applicationId = session.metadata?.passportApplicationId;
    if (!applicationId) return;

    // Matches on id alone, not stripeSessionId: a retried/resumed checkout overwrites the
    // application's stored session id with the newest attempt, which would otherwise orphan
    // an earlier session that actually got paid (exactly what happened when this shipped).
    const updated = await prisma.passportApplication.updateMany({
      where: { id: applicationId, paymentStatus: { not: "paid" } },
      data: { paymentStatus: "paid", paidAt: new Date(), stripeSessionId: session.id },
    });

    if (updated.count === 1) {
      const application = await prisma.passportApplication.findUnique({
        where: { id: applicationId },
        include: { user: true },
      });
      if (application) {
        inBackground("Passport receipt", sendPassportPaidEmail(application.user.email, application.fullName));
        inBackground(
          "Passport notice",
          sendAdminNoticeEmail("Kingdom Passport application paid", "Kingdom Passport application paid", [
            ["Applicant", `${application.fullName} (${application.user.email})`],
            ["Country", application.country],
            ["Fee", dollars(application.feeCents)],
          ]),
        );
      }
    }
    return;
  }

  if (kind === "donation") {
    const { userId, name, email, frequency } = session.metadata ?? {};
    if (!name || !email || !frequency) return;

    const amountCents = session.amount_total ?? 0;
    const customerId = typeof session.customer === "string" ? session.customer : null;
    const subscriptionId = typeof session.subscription === "string" ? session.subscription : null;

    const donation = await createOnce(() =>
      prisma.donation.create({
        data: {
          userId: userId || null,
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
