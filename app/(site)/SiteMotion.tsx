"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import styles from "./site.module.css";

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

/**
 * Scroll effects for the marketing pages. Renders nothing.
 * - reveals `[data-reveal]` elements as they scroll into view (re-checked on every page change)
 * - sets `data-scrolled` on the shell (header tightens) and `--scroll` (progress line)
 * With reduced motion on, nothing is hidden or animated.
 */
export function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-site]");
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Anything already on screen when we arm the reveals stays visible: hiding it and fading it back
    // in would delay what people (and Google's speed tests) see first.
    const vh = window.innerHeight;
    root.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])").forEach((el) => {
      if (el.getBoundingClientRect().top < vh) el.setAttribute("data-static", "");
    });

    root.classList.add(styles.motion);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    root
      .querySelectorAll("[data-reveal]:not([data-in])")
      .forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-site]");
    if (!root) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY > 24) root.setAttribute("data-scrolled", "");
      else root.removeAttribute("data-scrolled");
      root.style.setProperty(
        "--scroll",
        String(max > 0 ? clamp(window.scrollY / max) : 0),
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
