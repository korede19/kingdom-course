import "server-only";
import { serverSecret } from "@/lib/secretBox";
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";

export const RESET_CODE_TTL_MS = 10 * 60 * 1000; // 10 minutes
export const RESET_CODE_MAX_ATTEMPTS = 5;
export const RESET_CODE_LENGTH = 6;

/** Cryptographically random, zero-padded, e.g. "048213". */
export function generateResetCode(): string {
  return String(randomInt(0, 10 ** RESET_CODE_LENGTH)).padStart(RESET_CODE_LENGTH, "0");
}

/**
 * Keyed hash so a leaked database alone can't be turned back into codes. The key comes from a
 * server secret; the user id is mixed in so the same code never hashes the same twice.
 */
export function hashResetCode(userId: string, code: string): string {
  return createHmac("sha256", serverSecret()).update(`${userId}:${code}`).digest("hex");
}

export function resetCodeMatches(userId: string, code: string, storedHash: string): boolean {
  const a = Buffer.from(hashResetCode(userId, code), "hex");
  const b = Buffer.from(storedHash, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}
