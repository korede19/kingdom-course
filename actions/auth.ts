"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { DUMMY_HASH, hashPassword, verifyPassword } from "@/lib/password";
import { createSession, destroySession } from "@/lib/session";
import { LESSON_NUMS, MIN_PASSWORD_LENGTH } from "@/lib/constants";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { sendWelcomeEmail } from "@/lib/email";

export type AuthState = { error: string } | null;

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")),
  password: z.string().min(1, "Enter your email and password."),
});

const LOGIN_LIMIT = 8;
const LOGIN_ACCOUNT_LIMIT = 20;
const LOGIN_WINDOW_MS = 10 * 60 * 1000;

export async function loginAction(_prevState: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Enter your email and password." };
  }

  const { email, password } = parsed.data;
  const ip = await getClientIp();
  const rate = checkRateLimit(`login:${ip}:${email}`, LOGIN_LIMIT, LOGIN_WINDOW_MS);
  // A second, IP-independent limit per account stops guessing spread across many connections.
  const accountRate = checkRateLimit(`login-account:${email}`, LOGIN_ACCOUNT_LIMIT, LOGIN_WINDOW_MS);
  if (!rate.ok || !accountRate.ok) {
    const minutes = Math.ceil(Math.max(rate.retryAfterSeconds, accountRate.retryAfterSeconds) / 60);
    return { error: `Too many login attempts. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}.` };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  // Always run a password check, even for unknown emails, so response time doesn't reveal who has an account.
  const passwordOk = await verifyPassword(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !passwordOk) {
    return { error: "No matching account. Check your details or register." };
  }

  await createSession(user.id);
  redirect("/dashboard");
}

const registerSchema = z.object({
  name: z.string().trim().min(1, "Please fill in every field."),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")),
  password: z.string().min(MIN_PASSWORD_LENGTH, `Password should be at least ${MIN_PASSWORD_LENGTH} characters.`),
});

const REGISTER_LIMIT = 5;
const REGISTER_WINDOW_MS = 60 * 60 * 1000;

export async function registerAction(_prevState: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please fill in every field." };
  }
  const { name, email, password } = parsed.data;

  const ip = await getClientIp();
  const rate = checkRateLimit(`register:${ip}`, REGISTER_LIMIT, REGISTER_WINDOW_MS);
  if (!rate.ok) {
    return { error: "Too many accounts created from this connection. Please try again later." };
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "An account with that email already exists. Try logging in." };
  }

  const passwordHash = await hashPassword(password);
  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      progress: { create: LESSON_NUMS.map((lessonNum) => ({ lessonNum })) },
    },
  });

  await createSession(user.id);
  sendWelcomeEmail(user.email, user.name).catch((err: unknown) => console.error("[Auth] Welcome email failed:", err));
  redirect("/dashboard");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/login");
}
