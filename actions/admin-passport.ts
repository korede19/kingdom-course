"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin-session";
import { sendPassportPaidEmail } from "@/lib/email";

export async function markPassportPaidAction(applicationId: string): Promise<void> {
  await requireAdmin();

  const updated = await prisma.passportApplication.updateMany({
    where: { id: applicationId, paymentStatus: { not: "paid" } },
    data: { paymentStatus: "paid", paidAt: new Date() },
  });

  // Tell the applicant only when this click is what changed it (not on a repeat click).
  if (updated.count === 1) {
    const application = await prisma.passportApplication.findUnique({
      where: { id: applicationId },
      include: { user: true },
    });
    if (application) {
      sendPassportPaidEmail(application.user.email, application.fullName).catch((err: unknown) =>
        console.error("[Email] Passport receipt failed:", err),
      );
    }
  }

  revalidatePath("/admin/passport-applications");
  revalidatePath("/admin");
}

export async function markPassportPendingAction(applicationId: string): Promise<void> {
  await requireAdmin();

  await prisma.passportApplication.update({
    where: { id: applicationId },
    data: { paymentStatus: "pending", paidAt: null },
  });

  revalidatePath("/admin/passport-applications");
  revalidatePath("/admin");
}
