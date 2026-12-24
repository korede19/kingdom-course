import "server-only";
import { prisma } from "@/lib/db";

export type OverviewStats = {
  donationCount: number;
  donationTotalCents: number;
  newBookings: number;
  subscribers: number;
};

export async function getOverviewStats(): Promise<OverviewStats> {
  const [donationAgg, newBookings, subscribers] = await Promise.all([
    prisma.donation.aggregate({ _count: true, _sum: { amountCents: true }, where: { paymentStatus: "paid" } }),
    prisma.bookingInquiry.count({ where: { status: "new" } }),
    prisma.newsletterSubscriber.count({ where: { confirmedAt: { not: null }, unsubscribedAt: null } }),
  ]);

  return {
    donationCount: donationAgg._count,
    donationTotalCents: donationAgg._sum.amountCents ?? 0,
    newBookings,
    subscribers,
  };
}
