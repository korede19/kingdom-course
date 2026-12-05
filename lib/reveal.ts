import type { CSSProperties } from "react";

/**
 * Props that make an element fade and rise into view as it scrolls on screen (see SiteMotion).
 * `n` staggers siblings: each step waits a little longer than the one before.
 */
export function rv(n = 0, kind: "up" | "scale" | "group" = "up") {
  return { "data-reveal": kind, style: { "--d": n } as CSSProperties };
}
