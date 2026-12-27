import { beforeEach, describe, expect, it, vi } from "vitest";

// The public forms (booking, music gift, newsletter) talk to the database, Stripe and email. Those are
// replaced with fakes so the rules (validation, spam traps, limits, what gets saved and sent) are what's tested.
const db = vi.hoisted(() => ({
  bookingInquiry: { create: vi.fn() },
  newsletterSubscriber: { findUnique: vi.fn(), create: vi.fn(), update: vi.fn(), updateMany: vi.fn(), findUniqueOrThrow: vi.fn() },
}));
const email = vi.hoisted(() => ({
  adminInboxes: vi.fn(() => ["a@example.com", "b@example.com"]),
  sendBookingNotificationEmail: vi.fn(async () => {}),
  sendBookingConfirmationEmail: vi.fn(async () => {}),
  sendNewsletterConfirmEmail: vi.fn(async () => {}),
}));
const limit = vi.hoisted(() => ({ ok: true }));
const stripe = vi.hoisted(() => ({ create: vi.fn() }));

vi.mock("@/lib/db", () => ({ prisma: db }));
vi.mock("@/lib/email", () => email);
vi.mock("@/lib/rateLimit", () => ({
  checkRateLimit: () => ({ ok: limit.ok, retryAfterSeconds: 60 }),
  getClientIp: async () => "1.2.3.4",
}));
vi.mock("@/lib/stripe", () => ({
  getStripe: () => ({ checkout: { sessions: { create: stripe.create } } }),
  getAppUrl: () => "https://example.test",
}));
vi.mock("@/lib/session", () => ({ requireUser: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`REDIRECT:${url}`);
  },
}));

import { submitBookingAction } from "@/actions/booking";
import { submitMusicGiftAction, submitPublicGiftAction } from "@/actions/donations";
import { subscribeNewsletterAction } from "@/actions/newsletter";

const form = (fields: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.set(k, v);
  return f;
};

const goodBooking = {
  name: "Ada Obi",
  email: "ADA@Example.com",
  phone: "(714) 555-0100",
  eventType: "Church or ministry event",
  interest: "Keynote Concert",
  organization: "Grace Church",
  participants: "150",
  location: "Newport Beach, CA",
  message: "Hello",
};

beforeEach(() => {
  vi.clearAllMocks();
  limit.ok = true;
  db.bookingInquiry.create.mockResolvedValue({});
});

describe("booking request", () => {
  it("saves a valid request and emails every inbox plus a confirmation", async () => {
    const result = await submitBookingAction(null, form(goodBooking));
    expect(result).toEqual({ success: true });
    expect(db.bookingInquiry.create).toHaveBeenCalledOnce();
    expect(db.bookingInquiry.create.mock.calls[0]![0].data.email).toBe("ada@example.com");
    expect(email.sendBookingNotificationEmail).toHaveBeenCalledWith(["a@example.com", "b@example.com"], expect.anything());
    expect(email.sendBookingConfirmationEmail).toHaveBeenCalledWith("ada@example.com", "Ada Obi", "a@example.com");
  });

  it("rejects a bad email and keeps what was typed", async () => {
    const result = await submitBookingAction(null, form({ ...goodBooking, email: "nope" }));
    expect(result).toMatchObject({ error: expect.stringMatching(/valid email/i), values: { name: "Ada Obi" } });
    expect(db.bookingInquiry.create).not.toHaveBeenCalled();
  });

  it("rejects a missing name and a bad phone number", async () => {
    expect(await submitBookingAction(null, form({ ...goodBooking, name: "" }))).toMatchObject({ error: expect.stringMatching(/every required/i) });
    expect(await submitBookingAction(null, form({ ...goodBooking, phone: "abc" }))).toMatchObject({ error: expect.stringMatching(/phone/i) });
  });

  it("pretends success for bots but saves nothing", async () => {
    const result = await submitBookingAction(null, form({ ...goodBooking, website: "http://spam.test" }));
    expect(result).toEqual({ success: true });
    expect(db.bookingInquiry.create).not.toHaveBeenCalled();
  });

  it("stops when the rate limit is hit", async () => {
    limit.ok = false;
    expect(await submitBookingAction(null, form(goodBooking))).toMatchObject({ error: expect.stringMatching(/too many/i) });
    expect(db.bookingInquiry.create).not.toHaveBeenCalled();
  });

  it("still tells the visitor it worked if only the email fails", async () => {
    email.sendBookingNotificationEmail.mockRejectedValueOnce(new Error("resend down"));
    expect(await submitBookingAction(null, form(goodBooking))).toEqual({ success: true });
    expect(db.bookingInquiry.create).toHaveBeenCalledOnce();
  });

  it("reports a save failure honestly", async () => {
    db.bookingInquiry.create.mockRejectedValueOnce(new Error("db down"));
    expect(await submitBookingAction(null, form(goodBooking))).toMatchObject({ error: expect.stringMatching(/went wrong/i) });
  });
});

describe("music gift", () => {
  it("sends a valid gift to Stripe checkout in cents", async () => {
    stripe.create.mockResolvedValue({ url: "https://checkout.stripe.test/abc" });
    await expect(
      submitMusicGiftAction(null, form({ name: "Ada", email: "ada@example.com", amount: "25" })),
    ).rejects.toThrow("REDIRECT:https://checkout.stripe.test/abc");
    const args = stripe.create.mock.calls[0]![0];
    expect(args.line_items[0].price_data.unit_amount).toBe(2500);
    expect(args.metadata).toMatchObject({ kind: "donation", frequency: "once", source: "music" });
  });

  it("rejects amounts under $1 and over $10,000", async () => {
    expect(await submitMusicGiftAction(null, form({ name: "A", email: "a@example.com", amount: "0.5" }))).toMatchObject({ error: expect.stringMatching(/at least \$1/) });
    expect(await submitMusicGiftAction(null, form({ name: "A", email: "a@example.com", amount: "10001" }))).toMatchObject({ error: expect.stringMatching(/10,000/) });
    expect(stripe.create).not.toHaveBeenCalled();
  });

  it("rejects a missing amount and a bad email", async () => {
    expect(await submitMusicGiftAction(null, form({ name: "A", email: "a@example.com", amount: "" }))).toMatchObject({ error: expect.any(String) });
    expect(await submitMusicGiftAction(null, form({ name: "A", email: "bad", amount: "10" }))).toMatchObject({ error: expect.stringMatching(/valid email/i) });
  });

  it("explains a Stripe failure without charging", async () => {
    stripe.create.mockRejectedValueOnce(new Error("stripe down"));
    const result = await submitMusicGiftAction(null, form({ name: "A", email: "a@example.com", amount: "10" }));
    expect(result).toMatchObject({ error: expect.stringMatching(/Nothing was charged/) });
  });

  it("stops when the rate limit is hit", async () => {
    limit.ok = false;
    expect(await submitMusicGiftAction(null, form({ name: "A", email: "a@example.com", amount: "10" }))).toMatchObject({ error: expect.stringMatching(/too many/i) });
    expect(stripe.create).not.toHaveBeenCalled();
  });
});

describe("short booking form on the home page", () => {
  it("accepts a quick request and fills the detail fields it leaves out", async () => {
    db.bookingInquiry.create.mockResolvedValue({});
    const { organization, participants, location, interest, ...rest } = goodBooking;
    void organization; void participants; void location; void interest;
    const result = await submitBookingAction(null, form({ ...rest, quick: "1" }));
    expect(result).toEqual({ success: true });
    expect(db.bookingInquiry.create.mock.calls[0]![0].data).toMatchObject({
      organization: "Not given yet",
      participants: "Not given yet",
      location: "Not given yet",
      interest: "Something else",
    });
  });

  it("needs only the essentials on the full form, and saves the date with the message", async () => {
    db.bookingInquiry.create.mockResolvedValue({});
    const { organization, participants, location, phone, ...rest } = goodBooking;
    void organization; void participants; void location; void phone;
    expect(await submitBookingAction(null, form({ ...rest, eventDate: "14 June" }))).toEqual({ success: true });
    const saved = db.bookingInquiry.create.mock.calls[0]![0].data;
    expect(saved).toMatchObject({ phone: "Not given yet", organization: "Not given yet", message: "Event date: 14 June\n\nHello" });
    expect(saved).not.toHaveProperty("eventDate");
  });

  it("still asks what the visitor is interested in on the full form", async () => {
    const { interest, ...rest } = goodBooking;
    void interest;
    expect(await submitBookingAction(null, form(rest))).toMatchObject({ error: expect.stringMatching(/interested/i) });
  });
});

describe("public gift (support page)", () => {
  it("opens a monthly subscription checkout with the gift on the subscription too", async () => {
    stripe.create.mockResolvedValue({ url: "https://checkout.stripe.test/sub" });
    await expect(
      submitPublicGiftAction(null, form({ name: "Ada", email: "ada@example.com", amount: "25", frequency: "monthly", source: "home" })),
    ).rejects.toThrow("REDIRECT:https://checkout.stripe.test/sub");
    const args = stripe.create.mock.calls[0]![0];
    expect(args.mode).toBe("subscription");
    expect(args.line_items[0].price_data).toMatchObject({ unit_amount: 2500, recurring: { interval: "month" } });
    expect(args.subscription_data.metadata).toMatchObject({ kind: "donation", frequency: "monthly", source: "home" });
    expect(args.success_url).toContain("/support?thanks=1");
  });

  it("treats anything but 'monthly' as one-time and refuses an unknown source", async () => {
    stripe.create.mockResolvedValue({ url: "https://checkout.stripe.test/once" });
    await expect(
      submitPublicGiftAction(null, form({ name: "A", email: "a@example.com", amount: "10", frequency: "weekly", source: "support" })),
    ).rejects.toThrow("REDIRECT");
    expect(stripe.create.mock.calls[0]![0].mode).toBe("payment");
    stripe.create.mockClear();
    expect(await submitPublicGiftAction(null, form({ name: "A", email: "a@example.com", amount: "10", source: "evil" }))).toMatchObject({ error: expect.any(String) });
    expect(stripe.create).not.toHaveBeenCalled();
  });
});

describe("newsletter signup", () => {
  const signup = (e: string, extra: Record<string, string> = {}) => form({ email: e, source: "home", ...extra });

  it("creates a pending subscriber and sends a confirmation", async () => {
    db.newsletterSubscriber.findUnique.mockResolvedValue(null);
    db.newsletterSubscriber.create.mockResolvedValue({ id: "s1" });
    const result = await subscribeNewsletterAction(null, signup("New@Example.com"));
    expect(result).toMatchObject({ success: expect.stringMatching(/confirm/i) });
    expect(db.newsletterSubscriber.create).toHaveBeenCalledWith({ data: { email: "new@example.com", source: "home" } });
    expect(email.sendNewsletterConfirmEmail).toHaveBeenCalledWith("new@example.com", "s1", expect.stringMatching(/^[0-9a-f]{64}$/));
  });

  it("says the same thing and sends nothing for someone already subscribed", async () => {
    db.newsletterSubscriber.findUnique.mockResolvedValue({ id: "s1", confirmedAt: new Date(), unsubscribedAt: null });
    const result = await subscribeNewsletterAction(null, signup("a@example.com"));
    expect(result).toMatchObject({ success: expect.stringMatching(/confirm/i) });
    expect(email.sendNewsletterConfirmEmail).not.toHaveBeenCalled();
  });

  it("does not re-send a confirmation within two minutes", async () => {
    db.newsletterSubscriber.findUnique.mockResolvedValue({ id: "s1", confirmedAt: null, unsubscribedAt: null, lastEmailedAt: new Date() });
    await subscribeNewsletterAction(null, signup("a@example.com"));
    expect(email.sendNewsletterConfirmEmail).not.toHaveBeenCalled();
  });

  it("rejects a bad email, ignores bots, and respects the rate limit", async () => {
    expect(await subscribeNewsletterAction(null, signup("nope"))).toMatchObject({ error: expect.stringMatching(/valid email/i) });
    await subscribeNewsletterAction(null, signup("a@example.com", { website: "http://spam.test" }));
    expect(db.newsletterSubscriber.findUnique).not.toHaveBeenCalled();
    limit.ok = false;
    expect(await subscribeNewsletterAction(null, signup("a@example.com"))).toMatchObject({ error: expect.stringMatching(/too many/i) });
  });
});
