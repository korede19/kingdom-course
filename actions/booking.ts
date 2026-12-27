"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { adminInboxes, sendBookingConfirmationEmail, sendBookingNotificationEmail } from "@/lib/email";
import { BOOKING_EVENT_TYPES, BOOKING_INTERESTS } from "@/lib/booking";

export type BookingValues = {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  interest: string;
  organization: string;
  participants: string;
  location: string;
  message: string;
  eventDate: string;
};

export type BookingState = { error: string; values: BookingValues } | { success: true } | null;

const text = (max: number) => z.string().trim().min(1, "Please fill in every required field.").max(max);

const NOT_GIVEN = "Not given yet";

const bookingSchema = z.object({
  name: text(120),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")).pipe(z.string().max(200)),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine((v) => v === NOT_GIVEN || /^[\d\s()+\-.ext#]{6,40}$/i.test(v), "Enter a valid phone number."),
  eventType: z.enum(BOOKING_EVENT_TYPES, "Choose a type of event."),
  interest: z.enum(BOOKING_INTERESTS, "Choose what you are interested in."),
  organization: text(160),
  participants: text(40),
  location: text(200),
  message: z.string().trim().max(2000),
  eventDate: z.string().trim().max(80),
});

const LIMIT = 4;
const WINDOW_MS = 60 * 60 * 1000;

export async function submitBookingAction(_prev: BookingState, formData: FormData): Promise<BookingState> {
  const raw = (key: string) => String(formData.get(key) ?? "");
  const values: BookingValues = {
    name: raw("name"),
    email: raw("email"),
    phone: raw("phone"),
    eventType: raw("eventType"),
    interest: raw("interest"),
    organization: raw("organization"),
    participants: raw("participants"),
    location: raw("location"),
    message: raw("message"),
    eventDate: raw("eventDate"),
  };

  // Honeypot: real visitors never see or fill this field. Pretend success so bots move on.
  if (raw("website").trim() !== "") return { success: true };

  // Only the essentials are required. Fill the details a visitor skipped so the saved inquiry and the emails
  // still read sensibly; David's team can ask for the rest when they reply.
  const orNotGiven = (value: string) => value.trim() || NOT_GIVEN;
  const parsed = bookingSchema.safeParse({
    ...values,
    phone: orNotGiven(values.phone),
    organization: orNotGiven(values.organization),
    participants: orNotGiven(values.participants),
    location: orNotGiven(values.location),
    interest: values.interest || (raw("quick") === "1" ? "Something else" : ""),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check your details.", values };
  }

  const ip = await getClientIp();
  const rate = checkRateLimit(`booking:${ip}`, LIMIT, WINDOW_MS);
  if (!rate.ok) {
    return { error: "Too many requests from this connection. Please try again later.", values };
  }

  // The date is saved at the top of the message, so it reaches the admin page and the emails as they are.
  const { eventDate, ...rest } = parsed.data;
  const data = {
    ...rest,
    message: [eventDate && `Event date: ${eventDate}`, rest.message].filter(Boolean).join("\n\n"),
  };
  try {
    await prisma.bookingInquiry.create({
      data: { ...data, message: data.message || null },
    });
  } catch (err) {
    console.error("[Booking] Failed to save inquiry:", err);
    return { error: "Something went wrong on our side. Please try again in a moment.", values };
  }

  // One address or several separated by commas, e.g. "a@x.com, b@y.com".
  const inboxes = adminInboxes();
  const inbox = inboxes.length ? inboxes : undefined;
  try {
    if (inbox) await sendBookingNotificationEmail(inbox, data);
    else console.warn("[Booking] BOOKING_INBOX_EMAIL is not set. Inquiry saved but no notification sent.");
    await sendBookingConfirmationEmail(data.email, data.name, inbox?.[0]);
  } catch (err) {
    // The inquiry is already saved; an email hiccup should not tell the visitor it failed.
    console.error("[Booking] Email failed:", err);
  }

  return { success: true };
}
