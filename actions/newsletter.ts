"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { newsletterToken, newsletterTokenValid } from "@/lib/newsletter";
import { sendNewsletterConfirmEmail } from "@/lib/email";

export type NewsletterState = { error?: string; success?: string } | null;

const schema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")),
  source: z.enum(["home", "music"]),
});

const SIGNUP_LIMIT = 6;
const SIGNUP_WINDOW_MS = 60 * 60 * 1000;
const RESEND_COOLDOWN_MS = 2 * 60 * 1000;

/** The same reply whether the address is new, pending, or already on the list: nobody can probe who is subscribed. */
const CHECK_INBOX = "Almost there. Check your inbox and click the link to confirm.";

export async function subscribeNewsletterAction(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  // Hidden field a person never fills in. Bots do.
  if (String(formData.get("website") ?? "").trim() !== "") return { success: CHECK_INBOX };

  const parsed = schema.safeParse({ email: formData.get("email"), source: formData.get("source") });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Enter a valid email address." };
  const { email, source } = parsed.data;

  const ip = await getClientIp();
  if (!checkRateLimit(`newsletter:${ip}`, SIGNUP_LIMIT, SIGNUP_WINDOW_MS).ok) {
    return { error: "Too many attempts. Please try again later." };
  }

  const existing = await prisma.newsletterSubscriber.findUnique({ where: { email } });

  // Already confirmed and still subscribed: say nothing new, send nothing.
  if (existing?.confirmedAt && !existing.unsubscribedAt) return { success: CHECK_INBOX };

  const subscriber =
    existing ??
    (await prisma.newsletterSubscriber.create({ data: { email, source } }).catch(async () =>
      prisma.newsletterSubscriber.findUniqueOrThrow({ where: { email } }),
    ));

  const recent = Date.now() - (existing?.lastEmailedAt?.getTime() ?? 0) < RESEND_COOLDOWN_MS;
  if (!recent) {
    await prisma.newsletterSubscriber.update({ where: { id: subscriber.id }, data: { lastEmailedAt: new Date() } });
    sendNewsletterConfirmEmail(email, subscriber.id, newsletterToken(subscriber.id, "confirm")).catch((err: unknown) =>
      console.error("[Newsletter] Confirmation email failed:", err),
    );
  }
  return { success: CHECK_INBOX };
}

export type ConfirmState = { done?: "confirmed" | "unsubscribed"; error?: string } | null;

export async function confirmNewsletterAction(_prev: ConfirmState, formData: FormData): Promise<ConfirmState> {
  const id = String(formData.get("id") ?? "");
  const token = String(formData.get("t") ?? "");
  if (!id || !newsletterTokenValid(id, "confirm", token)) {
    return { error: "This link isn't valid. Please sign up again." };
  }
  const updated = await prisma.newsletterSubscriber.updateMany({
    where: { id },
    data: { confirmedAt: new Date(), unsubscribedAt: null },
  });
  if (updated.count !== 1) return { error: "This link isn't valid. Please sign up again." };
  return { done: "confirmed" };
}

export async function unsubscribeNewsletterAction(_prev: ConfirmState, formData: FormData): Promise<ConfirmState> {
  const id = String(formData.get("id") ?? "");
  const token = String(formData.get("t") ?? "");
  if (!id || !newsletterTokenValid(id, "unsubscribe", token)) {
    return { error: "This link isn't valid." };
  }
  await prisma.newsletterSubscriber.updateMany({ where: { id }, data: { unsubscribedAt: new Date() } });
  return { done: "unsubscribed" };
}
