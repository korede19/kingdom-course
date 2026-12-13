"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { DUMMY_HASH, verifyPassword } from "@/lib/password";
import {
  MFA_MAX_ATTEMPTS,
  createAdminSession,
  destroyAdminSession,
  getPendingAdminSession,
} from "@/lib/admin-session";
import { sha256Hex } from "@/lib/hash";
import { decryptSecret } from "@/lib/secretBox";
import { verifyTotp } from "@/lib/totp";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export type AdminAuthState = { error: string } | null;

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")),
  password: z.string().min(1, "Enter your email and password."),
});

const ADMIN_LOGIN_LIMIT = 5;
const ADMIN_LOGIN_WINDOW_MS = 15 * 60 * 1000;

export async function adminLoginAction(
  _prevState: AdminAuthState,
  formData: FormData,
): Promise<AdminAuthState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Enter your email and password." };
  }

  const { email, password } = parsed.data;
  const ip = await getClientIp();
  const rate = checkRateLimit(`admin-login:${ip}`, ADMIN_LOGIN_LIMIT, ADMIN_LOGIN_WINDOW_MS);
  const accountRate = checkRateLimit(`admin-login-account:${email}`, ADMIN_LOGIN_LIMIT * 2, ADMIN_LOGIN_WINDOW_MS);
  if (!rate.ok || !accountRate.ok) {
    const minutes = Math.ceil(Math.max(rate.retryAfterSeconds, accountRate.retryAfterSeconds) / 60);
    return { error: `Too many attempts. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}.` };
  }

  const admin = await prisma.admin.findUnique({ where: { email } });
  const passwordOk = await verifyPassword(password, admin?.passwordHash ?? DUMMY_HASH);
  if (!admin || !passwordOk) {
    return { error: "Invalid admin credentials." };
  }

  // With two-step login on, the password only opens a short "enter your code" window.
  await createAdminSession(admin.id, { pending: Boolean(admin.totpEnabledAt) });
  redirect(admin.totpEnabledAt ? "/admin/login" : "/admin");
}

const MFA_IP_LIMIT = 15;
const MFA_WINDOW_MS_LIMIT = 15 * 60 * 1000;

/** Step 2: authenticator code, or one of the one-time recovery codes. */
export async function adminVerifyCodeAction(
  _prevState: AdminAuthState,
  formData: FormData,
): Promise<AdminAuthState> {
  const raw = String(formData.get("code") ?? "").trim();
  if (!raw) return { error: "Enter the code from your authenticator app." };

  const ip = await getClientIp();
  if (!checkRateLimit(`admin-mfa:${ip}`, MFA_IP_LIMIT, MFA_WINDOW_MS_LIMIT).ok) {
    return { error: "Too many attempts. Please wait a few minutes." };
  }

  const pending = await getPendingAdminSession();
  if (!pending) {
    return { error: "That sign-in expired. Please sign in again." };
  }

  // Count the try first so parallel requests can't get extra guesses.
  const { mfaAttempts } = await prisma.adminSession.update({
    where: { id: pending.id },
    data: { mfaAttempts: { increment: 1 } },
    select: { mfaAttempts: true },
  });
  if (mfaAttempts > MFA_MAX_ATTEMPTS) {
    await prisma.adminSession.delete({ where: { id: pending.id } }).catch(() => {});
    return { error: "Too many wrong codes. Please sign in again." };
  }

  const admin = pending.admin;
  let ok = false;

  const digits = raw.replace(/\s+/g, "");
  if (/^\d{6}$/.test(digits) && admin.totpSecret) {
    const step = verifyTotp(decryptSecret(admin.totpSecret), digits, admin.totpLastStep);
    if (step !== null) {
      // Only one request can claim a given 30-second code.
      const claimed = await prisma.admin.updateMany({
        where: { id: admin.id, OR: [{ totpLastStep: null }, { totpLastStep: { lt: step } }] },
        data: { totpLastStep: step },
      });
      ok = claimed.count === 1;
    }
  } else {
    const normalized = raw.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (normalized.length >= 8) {
      const claimed = await prisma.adminRecoveryCode.updateMany({
        where: { adminId: admin.id, codeHash: sha256Hex(normalized), usedAt: null },
        data: { usedAt: new Date() },
      });
      ok = claimed.count === 1;
    }
  }

  if (!ok) {
    const left = MFA_MAX_ATTEMPTS - mfaAttempts;
    return {
      error:
        left > 0
          ? `That code isn't right. ${left} ${left === 1 ? "try" : "tries"} left.`
          : "Too many wrong codes. Please sign in again.",
    };
  }

  // A brand-new session replaces the pending one, so nothing carried over from before the code step.
  await prisma.adminSession.delete({ where: { id: pending.id } }).catch(() => {});
  await createAdminSession(admin.id);
  redirect("/admin");
}

export async function adminLogoutAction(): Promise<void> {
  await destroyAdminSession();
  redirect("/admin/login");
}
