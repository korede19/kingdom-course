"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { sendPasswordChangedEmail, sendPasswordResetEmail } from "@/lib/email";
import {
  RESET_CODE_MAX_ATTEMPTS,
  RESET_CODE_TTL_MS,
  generateResetCode,
  hashResetCode,
  resetCodeMatches,
} from "@/lib/resetCode";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { MIN_PASSWORD_LENGTH } from "@/lib/constants";

export type ResetRequestState = { error: string } | null;

const REQUEST_IP_LIMIT = 5;
const REQUEST_EMAIL_LIMIT = 3;
const REQUEST_WINDOW_MS = 15 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;

const emailField = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address."));

/**
 * Step 1: email in, code out. The visitor always lands on the "enter your code" page whether or not
 * the account exists, so this form can't be used to find out who has an account.
 */
export async function requestPasswordResetAction(
  _prevState: ResetRequestState,
  formData: FormData,
): Promise<ResetRequestState> {
  const parsed = emailField.safeParse(formData.get("email"));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Enter a valid email address." };
  }
  const email = parsed.data;

  const ip = await getClientIp();
  if (
    !checkRateLimit(`reset-request:ip:${ip}`, REQUEST_IP_LIMIT, REQUEST_WINDOW_MS).ok ||
    !checkRateLimit(`reset-request:email:${email}`, REQUEST_EMAIL_LIMIT, REQUEST_WINDOW_MS).ok
  ) {
    return { error: "Too many requests. Please wait a few minutes and try again." };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (user) {
    const latest = await prisma.passwordResetCode.findFirst({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    });
    const coolingDown = latest && Date.now() - latest.createdAt.getTime() < RESEND_COOLDOWN_MS;

    if (!coolingDown) {
      const code = generateResetCode();
      await prisma.$transaction([
        // Only the newest code works.
        prisma.passwordResetCode.deleteMany({ where: { userId: user.id } }),
        prisma.passwordResetCode.create({
          data: {
            userId: user.id,
            codeHash: hashResetCode(user.id, code),
            expiresAt: new Date(Date.now() + RESET_CODE_TTL_MS),
          },
        }),
      ]);
      sendPasswordResetEmail(user.email, user.name, code).catch((err: unknown) =>
        console.error("[PasswordReset] Failed to send reset code:", err),
      );
    }
  }

  redirect(`/reset-password?email=${encodeURIComponent(email)}`);
}

/** `code` is sent back so a typo elsewhere in the form doesn't make people retype it. */
export type ResetPasswordState = { error: string; code?: string } | null;

const resetSchema = z.object({
  email: emailField,
  code: z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit code from your email."),
  password: z.string().min(MIN_PASSWORD_LENGTH, `Password should be at least ${MIN_PASSWORD_LENGTH} characters.`),
});

const VERIFY_LIMIT = 10;
const VERIFY_WINDOW_MS = 15 * 60 * 1000;
const BAD_CODE = "That code is incorrect or has expired. Check the email, or go back and request a new code.";

/** Step 2: email + code + new password. */
export async function resetPasswordAction(
  _prevState: ResetPasswordState,
  formData: FormData,
): Promise<ResetPasswordState> {
  const parsed = resetSchema.safeParse({
    email: formData.get("email"),
    code: formData.get("code"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    const typed = String(formData.get("code") ?? "").replace(/\D/g, "").slice(0, 6);
    return { error: parsed.error.issues[0]?.message ?? "Please check your details.", code: typed };
  }
  const { email, code, password } = parsed.data;

  const ip = await getClientIp();
  if (
    !checkRateLimit(`reset-verify:ip:${ip}`, VERIFY_LIMIT, VERIFY_WINDOW_MS).ok ||
    !checkRateLimit(`reset-verify:email:${email}`, VERIFY_LIMIT, VERIFY_WINDOW_MS).ok
  ) {
    return { error: "Too many attempts. Please wait a few minutes and try again." };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  const record = user
    ? await prisma.passwordResetCode.findFirst({
        where: { userId: user.id, usedAt: null },
        orderBy: { createdAt: "desc" },
      })
    : null;

  if (!user || !record || record.expiresAt < new Date() || record.attempts >= RESET_CODE_MAX_ATTEMPTS) {
    return { error: BAD_CODE, code };
  }

  // Count the guess first so parallel requests can't sneak extra tries past the limit.
  const { attempts } = await prisma.passwordResetCode.update({
    where: { id: record.id },
    data: { attempts: { increment: 1 } },
    select: { attempts: true },
  });
  if (attempts > RESET_CODE_MAX_ATTEMPTS) return { error: BAD_CODE, code };

  if (!resetCodeMatches(user.id, code, record.codeHash)) {
    const left = RESET_CODE_MAX_ATTEMPTS - attempts;
    return {
      code,
      error:
        left > 0
          ? `That code isn't right. You have ${left} ${left === 1 ? "try" : "tries"} left.`
          : "Too many wrong codes. Please go back and request a new one.",
    };
  }

  const passwordHash = await hashPassword(password);

  // One all-or-nothing step: claim the code (only one request can flip usedAt from null), change the
  // password and sign everyone out. If anything fails, nothing is used up and the code still works.
  const done = await prisma.$transaction(async (tx) => {
    const claimed = await tx.passwordResetCode.updateMany({
      where: { id: record.id, usedAt: null },
      data: { usedAt: new Date() },
    });
    if (claimed.count !== 1) return false;
    await tx.user.update({ where: { id: user.id }, data: { passwordHash } });
    await tx.passwordResetCode.deleteMany({ where: { userId: user.id } });
    await tx.session.deleteMany({ where: { userId: user.id } });
    return true;
  });
  if (!done) return { error: BAD_CODE, code };

  sendPasswordChangedEmail(user.email, user.name).catch((err: unknown) =>
    console.error("[PasswordReset] Failed to send password-changed notice:", err),
  );

  redirect("/login?reset=success");
}
