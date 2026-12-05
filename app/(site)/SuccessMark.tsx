import styles from "./site.module.css";

/** A check mark that draws itself, shown when a form or gift goes through. */
export function SuccessMark() {
  return (
    <svg
      className={styles.successMark}
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="3" />
      <path
        d="M19 33.5 28.5 43 45.5 24"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
