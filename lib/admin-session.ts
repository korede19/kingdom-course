import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { ADMIN_SESSION_COOKIE as COOKIE_NAME } from "@/lib/constants";
import { newSessionToken, sessionIdFor } from "@/lib/sessionToken";
import type { Admin } from "@prisma/client";

const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours — shorter-lived than user sessions
/** After the password is accepted the admin has this long to enter the authenticator code. */
export const MFA_WINDOW_MS = 5 * 60 * 1000;
export const MFA_MAX_ATTEMPTS = 5;

/** `pending` sessions only prove the password; they open nothing until the code is accepted. */
export async function createAdminSession(adminId: string, opts: { pending?: boolean } = {}): Promise<void> {
  const { token, id } = newSessionToken();
  const expiresAt = new Date(Date.now() + (opts.pending ? MFA_WINDOW_MS : SESSION_TTL_MS));

  await prisma.adminSession.create({
    data: { id, adminId, expiresAt, mfaPending: Boolean(opts.pending) },
  });

  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroyAdminSession(): Promise<void> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (token) {
    await prisma.adminSession.deleteMany({ where: { id: sessionIdFor(token) } });
  }
  store.delete(COOKIE_NAME);
}

async function readSession() {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const session = await prisma.adminSession.findUnique({
    where: { id: sessionIdFor(token) },
    include: { admin: true },
  });
  if (!session) return null;
  if (session.expiresAt < new Date()) {
    await prisma.adminSession.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }
  return session;
}

/** The signed-in admin, only once both steps are done. Does not redirect. Deduped per-request. */
export const getSessionAdmin = cache(async (): Promise<Admin | null> => {
  const session = await readSession();
  return session && !session.mfaPending ? session.admin : null;
});

/** The admin who has entered a correct password but not yet the code, if any. */
export async function getPendingAdminSession() {
  const session = await readSession();
  return session && session.mfaPending ? session : null;
}

/** Signed in, enrolled or not. Used only by the page where an admin turns two-step login on. */
export async function requireAdminSession(): Promise<Admin> {
  const admin = await getSessionAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

/** For protected admin pages and Server Actions: signed in with both steps, and two-step login turned on. */
export async function requireAdmin(): Promise<Admin> {
  const admin = await requireAdminSession();
  if (!admin.totpEnabledAt) redirect("/admin/security");
  return admin;
}
