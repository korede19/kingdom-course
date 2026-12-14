import { prisma } from "@/lib/db";
import { getSessionAdmin } from "@/lib/admin-session";

export const dynamic = "force-dynamic";

/** A spreadsheet-safe field: quoted, and a leading = + - @ is defused so it can't run as a formula. */
function csv(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET() {
  // Route handlers have no layout above them, so check the session (both steps, two-step login on) here.
  const admin = await getSessionAdmin();
  if (!admin || !admin.totpEnabledAt) return new Response("Not found", { status: 404 });

  const rows = await prisma.newsletterSubscriber.findMany({
    where: { confirmedAt: { not: null }, unsubscribedAt: null },
    orderBy: { confirmedAt: "desc" },
  });
  const lines = ["email,source,confirmed_at", ...rows.map((r) => [csv(r.email), csv(r.source), csv(r.confirmedAt!.toISOString())].join(","))];

  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="subscribers.csv"',
      "Cache-Control": "no-store",
    },
  });
}
