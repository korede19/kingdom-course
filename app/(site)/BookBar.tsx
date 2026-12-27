"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PHONE } from "@/lib/site";
import styles from "./site.module.css";

/** Call and Book, always in reach of a thumb on phones. Hidden where a form is already the point of the page. */
export function BookBar() {
  const pathname = usePathname();
  if (["/contact", "/support", "/speaker-sheet"].some((p) => pathname.startsWith(p))) return null;
  return (
    <div className={styles.bookBar}>
      <a href={`tel:${PHONE.tel}`} aria-label={`Call ${PHONE.display}`}>
        Call
      </a>
      <Link href="/contact">Book David</Link>
    </div>
  );
}
