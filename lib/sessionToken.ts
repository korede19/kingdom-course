import "server-only";
import { createHash, randomBytes } from "node:crypto";

/**
 * Session cookies hold a random token; the database stores only its SHA-256 hash. A stolen or leaked
 * database therefore can't be replayed as logins. (The token is 256 bits of randomness, so a plain
 * fast hash is enough: there is nothing to guess.)
 */
export function newSessionToken(): { token: string; id: string } {
  const token = randomBytes(32).toString("hex");
  return { token, id: sessionIdFor(token) };
}

export function sessionIdFor(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}
