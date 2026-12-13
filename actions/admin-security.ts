"use server";

import { randomBytes } from "node:crypto";
import { prisma } from "@/lib/db";
import { requireAdminSession } from "@/lib/admin-session";
import { sha256Hex } from "@/lib/hash";
import { decryptSecret } from "@/lib/secretBox";
import { verifyTotp } from "@/lib/totp";
import { checkRateLimit } from "@/lib/rateLimit";

export type SecurityState = { error?: string; codes?: string[] } | null;

const RECOVERY_CODE_COUNT = 8;

/** Ten letters/digits shown as "a1b2c-3d4e5". Stored hashed; shown only once. */
function makeRecoveryCodes(): { shown: string[]; hashes: string[] } {
  const raw = Array.from({ length: RECOVERY_CODE_COUNT }, () => randomBytes(5).toString("hex"));
  return {
    shown: raw.map((c) => `${c.slice(0, 5)}-${c.slice(5)}`),
    hashes: raw.map((c) => sha256Hex(c)),
  };
}

async function checkAuthenticatorCode(adminId: string, code: string): Promise<boolean> {
  const admin = await prisma.admin.findUnique({ where: { id: adminId } });
  if (!admin?.totpSecret) return false;
  const step = verifyTotp(decryptSecret(admin.totpSecret), code.replace(/\s+/g, ""), admin.totpLastStep);
  if (step === null) return false;
  const claimed = await prisma.admin.updateMany({
    where: { id: adminId, OR: [{ totpLastStep: null }, { totpLastStep: { lt: step } }] },
    data: { totpLastStep: step },
  });
  return claimed.count === 1;
}

/** Turns two-step login on, after proving the app is set up by entering a current code. */
export async function enableTwoStepAction(_prev: SecurityState, formData: FormData): Promise<SecurityState> {
  const admin = await requireAdminSession();
  if (admin.totpEnabledAt) return { error: "Two-step login is already on." };
  if (!checkRateLimit(`admin-2fa-setup:${admin.id}`, 10, 15 * 60 * 1000).ok) {
    return { error: "Too many attempts. Please wait a few minutes." };
  }

  const code = String(formData.get("code") ?? "");
  if (!(await checkAuthenticatorCode(admin.id, code))) {
    return { error: "That code didn't match. Check the code in your app and try again." };
  }

  const { shown, hashes } = makeRecoveryCodes();
  await prisma.$transaction([
    prisma.admin.update({ where: { id: admin.id }, data: { totpEnabledAt: new Date() } }),
    prisma.adminRecoveryCode.deleteMany({ where: { adminId: admin.id } }),
    prisma.adminRecoveryCode.createMany({ data: hashes.map((codeHash) => ({ adminId: admin.id, codeHash })) }),
  ]);
  return { codes: shown };
}

/** Replaces the backup codes. Needs a current authenticator code so a stolen session alone can't do it. */
export async function regenerateRecoveryCodesAction(_prev: SecurityState, formData: FormData): Promise<SecurityState> {
  const admin = await requireAdminSession();
  if (!admin.totpEnabledAt) return { error: "Turn on two-step login first." };
  if (!checkRateLimit(`admin-2fa-regen:${admin.id}`, 10, 15 * 60 * 1000).ok) {
    return { error: "Too many attempts. Please wait a few minutes." };
  }

  const code = String(formData.get("code") ?? "");
  if (!(await checkAuthenticatorCode(admin.id, code))) {
    return { error: "That code didn't match. Wait for the next code in your app and try again." };
  }

  const { shown, hashes } = makeRecoveryCodes();
  await prisma.$transaction([
    prisma.adminRecoveryCode.deleteMany({ where: { adminId: admin.id } }),
    prisma.adminRecoveryCode.createMany({ data: hashes.map((codeHash) => ({ adminId: admin.id, codeHash })) }),
  ]);
  return { codes: shown };
}
