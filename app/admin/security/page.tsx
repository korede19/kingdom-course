import type { Metadata } from "next";
import Link from "next/link";
import QRCode from "qrcode";
import { prisma } from "@/lib/db";
import { requireAdminSession } from "@/lib/admin-session";
import { decryptSecret, encryptSecret } from "@/lib/secretBox";
import { generateTotpSecret, otpauthUri } from "@/lib/totp";
import { SecurityPanel } from "./SecurityPanel";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Security · Kingdom Culture Academy",
  robots: { index: false, follow: false },
};

export default async function AdminSecurityPage() {
  const admin = await requireAdminSession();
  const enabled = Boolean(admin.totpEnabledAt);

  let qr = "";
  let secret = "";
  if (!enabled) {
    let stored = admin.totpSecret;
    if (!stored) {
      // Only the first request wins if the page is opened twice at once.
      await prisma.admin.updateMany({ where: { id: admin.id, totpSecret: null }, data: { totpSecret: encryptSecret(generateTotpSecret()) } });
      stored = (await prisma.admin.findUniqueOrThrow({ where: { id: admin.id } })).totpSecret!;
    }
    secret = decryptSecret(stored);
    qr = await QRCode.toDataURL(otpauthUri(admin.email, secret), { margin: 1, width: 220 });
  }

  const remaining = enabled ? await prisma.adminRecoveryCode.count({ where: { adminId: admin.id, usedAt: null } }) : 0;

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.heading}>{enabled ? "Two-step login is on" : "Turn on two-step login"}</h1>
        <SecurityPanel enabled={enabled} qr={qr} secret={secret} remaining={remaining} />
        {enabled ? (
          <Link href="/admin" className={styles.back}>
            ← Back to dashboard
          </Link>
        ) : null}
      </div>
    </div>
  );
}
