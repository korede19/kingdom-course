import bcrypt from "bcryptjs";

const SALT_ROUNDS = 12;

/** A real bcrypt hash of a random string, compared against when an email isn't registered. */
export const DUMMY_HASH = bcrypt.hashSync("not-a-real-password-" + Math.random(), SALT_ROUNDS);

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
