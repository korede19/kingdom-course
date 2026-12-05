import type { CSSProperties } from "react";
import styles from "./site.module.css";

/**
 * Headline text whose words rise out of a mask one after another. Plays with plain CSS on load, so it
 * needs no JavaScript. Screen readers get the sentence once, as normal text.
 */
export function RiseWords({
  text,
  start = 0,
}: {
  text: string;
  start?: number;
}) {
  const words = text.split(" ");
  return (
    <>
      <span className={styles.srOnly}>{text} </span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={`${w}-${i}`}>
            <span className={styles.word}>
              <span
                className={styles.wordInner}
                style={{ "--w": start + i } as CSSProperties}
              >
                {w}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </>
  );
}
