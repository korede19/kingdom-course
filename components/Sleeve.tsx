import type { CSSProperties } from "react";
import { ALBUMS } from "@/lib/music";
import styles from "./Sleeve.module.css";

/** Colour pairs for the typographic record sleeves, in album order. */
const SLEEVES = ["amber", "ink", "rose", "night", "berry", "clay", "teal", "gold", "paper"] as const;

/** Sizes a sleeve title so its longest word just fills the sleeve, and never breaks mid-word. */
function fitTitle(title: string) {
  const longest = Math.max(...title.split(/\s+/).map((w) => w.length));
  return { "--fit": Math.min(24, 148 / longest) } as CSSProperties;
}

/** One of David's albums as a record: a lettered sleeve with the disc behind it, which slides out on hover. */
export function Sleeve({ slug, title }: { slug: string; title: string }) {
  const index = Math.max(0, ALBUMS.findIndex((a) => a.slug === slug));
  return (
    <span className={styles.record} data-sleeve={SLEEVES[index % SLEEVES.length]}>
      <span className={styles.disc} aria-hidden="true" />
      <span className={styles.sleeve}>
        <span className={styles.sleeveTitle} style={fitTitle(title)}>
          {title}
        </span>
        <span className={styles.sleeveBy}>David Dixon</span>
      </span>
    </span>
  );
}
