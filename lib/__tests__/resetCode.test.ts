import { describe, it, expect, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { generateResetCode, hashResetCode, resetCodeMatches, RESET_CODE_TTL_MS } from "@/lib/resetCode";

describe("reset codes", () => {
  it("are six digits, including leading zeros", () => {
    for (let i = 0; i < 300; i++) expect(generateResetCode()).toMatch(/^\d{6}$/);
  });

  it("expire after ten minutes", () => {
    expect(RESET_CODE_TTL_MS).toBe(10 * 60 * 1000);
  });

  it("match only the right code for the right user", () => {
    const hash = hashResetCode("user-1", "123456");
    expect(resetCodeMatches("user-1", "123456", hash)).toBe(true);
    expect(resetCodeMatches("user-1", "123457", hash)).toBe(false);
    expect(resetCodeMatches("user-2", "123456", hash)).toBe(false);
  });

  it("never store the code itself", () => {
    expect(hashResetCode("user-1", "123456")).not.toContain("123456");
  });
});
