"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin-session";
import { BOOKING_STATUSES } from "@/lib/booking";

export async function updateBookingStatusAction(inquiryId: string, formData: FormData): Promise<void> {
  await requireAdmin();

  const status = String(formData.get("status") ?? "");
  if (!(BOOKING_STATUSES as readonly string[]).includes(status)) return;

  await prisma.bookingInquiry.updateMany({ where: { id: inquiryId }, data: { status } });
  revalidatePath("/admin/bookings");
}
