"use client";

import { usePathname } from "next/navigation";
import { GiveBand } from "@/components/GiveBand";

/** The giving appeal above the footer of every public page, except where giving is already the point. */
export function GiveBandSlot() {
  const pathname = usePathname();
  // Music has its own gift form, so a second appeal right under it would only repeat it.
  if (pathname.startsWith("/music")) return null;
  if (pathname.startsWith("/support") || pathname.startsWith("/contact") || pathname.startsWith("/speaker-sheet")) return null;
  return <GiveBand />;
}
