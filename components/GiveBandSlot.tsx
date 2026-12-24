"use client";

import { usePathname } from "next/navigation";
import { GiveBand } from "@/components/GiveBand";

/** The giving appeal above the footer of every public page, except where giving is already the point. */
export function GiveBandSlot() {
  const pathname = usePathname();
  if (pathname.startsWith("/support") || pathname.startsWith("/contact") || pathname.startsWith("/speaker-sheet")) return null;
  return <GiveBand />;
}
