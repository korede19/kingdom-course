"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import styles from "../site.module.css";

/**
 * Appears right after someone starts an album download (the moment they are most grateful) with a
 * quiet, dismissible invitation to give. It never blocks the download: the link opens in its own tab.
 */
export function GiftNudge() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest("a[data-download]");
      if (!link) return;
      track("Download started");
      setTimeout(() => setOpen(true), 900);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!open) return null;

  return (
    <aside className={styles.nudge} role="status">
      <p>
        <strong>Enjoying the music?</strong> It is free, and a gift keeps more coming.
      </p>
      <div>
        <Link href="/support?amount=10&frequency=once#gift" onClick={() => track("Gift nudge clicked")}>
          ♥ Say thanks
        </Link>
        <button type="button" onClick={() => setOpen(false)} aria-label="Dismiss">
          Not now
        </button>
      </div>
    </aside>
  );
}
