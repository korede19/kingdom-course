import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { serverSecret } from "@/lib/secretBox";

/**
 * Confirm and unsubscribe links carry a signature made from the subscriber id and a server secret,
 * so nobody can confirm or remove someone else's address by guessing ids. Nothing extra is stored.
 */
export function newsletterToken(subscriberId: string, purpose: "confirm" | "unsubscribe"): string {
  return createHmac("sha256", serverSecret()).update(`newsletter:${purpose}:${subscriberId}`).digest("hex");
}

export function newsletterTokenValid(subscriberId: string, purpose: "confirm" | "unsubscribe", token: string): boolean {
  const expected = Buffer.from(newsletterToken(subscriberId, purpose), "hex");
  let given: Buffer;
  try {
    given = Buffer.from(token, "hex");
  } catch {
    return false;
  }
  return given.length === expected.length && timingSafeEqual(given, expected);
}
