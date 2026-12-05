/** Shared by the booking form (client) and its server action. */
export const BOOKING_EVENT_TYPES = [
  "Corporate event or conference",
  "Church or ministry event",
  "Fundraiser or gala",
  "Private or family celebration",
  "Other",
] as const;

export const BOOKING_INTERESTS = [
  "Keynote Concert",
  "A Prelude to Success",
  "Custom song",
  "Something else",
] as const;

export const BOOKING_STATUSES = ["new", "contacted", "booked", "closed"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  new: "New",
  contacted: "Contacted",
  booked: "Booked",
  closed: "Closed",
};
