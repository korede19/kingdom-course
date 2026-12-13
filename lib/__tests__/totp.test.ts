import { describe, it, expect, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { base32Decode, base32Encode, generateTotpSecret, totpCode, verifyTotp } from "@/lib/totp";
import { decryptSecret, encryptSecret } from "@/lib/secretBox";
import { newSessionToken, sessionIdFor } from "@/lib/sessionToken";

// RFC 6238 test secret: ASCII "12345678901234567890".
const RFC_SECRET = base32Encode(Buffer.from("12345678901234567890"));

describe("TOTP (RFC 6238)", () => {
  it("matches the RFC test vectors", () => {
    expect(totpCode(RFC_SECRET, Math.floor(59 / 30), 8)).toBe("94287082");
    expect(totpCode(RFC_SECRET, Math.floor(1111111109 / 30), 8)).toBe("07081804");
    expect(totpCode(RFC_SECRET, Math.floor(1234567890 / 30), 8)).toBe("89005924");
  });

  it("round-trips base32", () => {
    const s = generateTotpSecret();
    expect(base32Encode(base32Decode(s))).toBe(s);
    expect(s).toMatch(/^[A-Z2-7]{32}$/);
  });

  it("accepts the current code and one window either side, not further", () => {
    const now = 1_700_000_000_000;
    const step = Math.floor(now / 1000 / 30);
    expect(verifyTotp(RFC_SECRET, totpCode(RFC_SECRET, step), null, now)).toBe(step);
    expect(verifyTotp(RFC_SECRET, totpCode(RFC_SECRET, step - 1), null, now)).toBe(step - 1);
    expect(verifyTotp(RFC_SECRET, totpCode(RFC_SECRET, step + 1), null, now)).toBe(step + 1);
    expect(verifyTotp(RFC_SECRET, totpCode(RFC_SECRET, step - 3), null, now)).toBeNull();
    expect(verifyTotp(RFC_SECRET, totpCode(RFC_SECRET, step + 3), null, now)).toBeNull();
  });

  it("refuses a code that was already used", () => {
    const now = 1_700_000_000_000;
    const step = Math.floor(now / 1000 / 30);
    expect(verifyTotp(RFC_SECRET, totpCode(RFC_SECRET, step), step, now)).toBeNull();
    expect(verifyTotp(RFC_SECRET, totpCode(RFC_SECRET, step), step - 1, now)).toBe(step);
  });

  it("rejects malformed input", () => {
    expect(verifyTotp(RFC_SECRET, "12345", null)).toBeNull();
    expect(verifyTotp(RFC_SECRET, "abcdef", null)).toBeNull();
    expect(verifyTotp(RFC_SECRET, "1234567", null)).toBeNull();
  });
});

describe("secret storage", () => {
  it("encrypts and decrypts, and never stores the plain value", () => {
    const boxed = encryptSecret("JBSWY3DPEHPK3PXP");
    expect(boxed).not.toContain("JBSWY3DPEHPK3PXP");
    expect(decryptSecret(boxed)).toBe("JBSWY3DPEHPK3PXP");
  });

  it("detects tampering", () => {
    const raw = Buffer.from(encryptSecret("secret"), "base64");
    raw[raw.length - 1] ^= 1;
    expect(() => decryptSecret(raw.toString("base64"))).toThrow();
  });
});

describe("session tokens", () => {
  it("store only a hash of the cookie value", () => {
    const { token, id } = newSessionToken();
    expect(id).not.toBe(token);
    expect(id).toBe(sessionIdFor(token));
    expect(id).toMatch(/^[0-9a-f]{64}$/);
    expect(newSessionToken().token).not.toBe(token);
  });
});
