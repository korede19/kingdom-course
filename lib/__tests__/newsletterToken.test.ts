import { describe, expect, it } from "vitest";
import { newsletterToken, newsletterTokenValid } from "@/lib/newsletter";

describe("newsletter links", () => {
  it("accept their own signature only", () => {
    const t = newsletterToken("sub1", "confirm");
    expect(newsletterTokenValid("sub1", "confirm", t)).toBe(true);
    expect(newsletterTokenValid("sub2", "confirm", t)).toBe(false);
    expect(newsletterTokenValid("sub1", "unsubscribe", t)).toBe(false);
    expect(newsletterTokenValid("sub1", "confirm", "zz")).toBe(false);
    expect(newsletterTokenValid("sub1", "confirm", "")).toBe(false);
  });
});
