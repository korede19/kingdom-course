"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CREATE_ACCOUNT,
  DAVID_SECTION_PREFIXES,
  MEGA_GROUPS,
  NAV_ITEMS,
  SIGN_IN,
} from "@/lib/nav";
import { KcaLogo } from "@/components/Logo";
import { Icon } from "@/components/Icon";
import styles from "./PrimaryNav.module.css";

/** First focusable element on every page, so keyboard and screen-reader users can jump past the header. */
export function SkipLink() {
  return (
    <a href="#content" className={styles.skip}>
      Skip to main content
    </a>
  );
}

function isCurrent(pathname: string, href: string): boolean {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

function inDavidSection(pathname: string): boolean {
  if (pathname === "/") return true;
  return DAVID_SECTION_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

/**
 * The header logo follows the section. On the course it is the Academy logo; on David's pages it is
 * his own name. Both look like one family (same colour, same height) so it still reads as one site,
 * and each links to the front page of the section you are in.
 */
export function BrandLink({
  className,
  kcaHeight = 36,
}: {
  className?: string;
  kcaHeight?: number;
}) {
  const pathname = usePathname();
  if (inDavidSection(pathname)) {
    return (
      <Link
        key="david"
        href="/"
        className={`${className ?? ""} ${styles.brand}`}
      >
        <span className={styles.brandName}>David Dixon</span>
        <span className={styles.brandTag}>The SingInspirationalist</span>
      </Link>
    );
  }
  return (
    <Link
      key="kca"
      href="/free-course"
      className={`${className ?? ""} ${styles.brand}`}
      aria-label="Kingdom Culture Academy, course home page"
    >
      <KcaLogo height={kcaHeight} />
    </Link>
  );
}

const COVERS = [
  { src: "/images/music/gospel-standard.jpg", alt: "" },
  { src: "/images/music/heart-to-heart.jpg", alt: "" },
  { src: "/images/music/acoustic-live.jpg", alt: "" },
];

/** Desktop navigation: three labelled groups that open a panel explaining what is inside each. */
export function MegaNav() {
  const pathname = usePathname();
  const panelId = useId();
  const [openId, setOpenId] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const enterTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (enterTimer.current) clearTimeout(enterTimer.current);
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
  };

  const close = useCallback(() => {
    if (enterTimer.current) clearTimeout(enterTimer.current);
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setOpenId(null);
  }, []);

  useEffect(() => {
    return () => {
      if (enterTimer.current) clearTimeout(enterTimer.current);
      if (leaveTimer.current) clearTimeout(leaveTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!openId) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node))
        close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      rootRef.current
        ?.querySelector<HTMLButtonElement>("button[aria-expanded=true]")
        ?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openId, close]);

  const hoverOpen = (id: string, e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimers();
    // Switching between groups is instant; the first open waits a beat so passing over doesn't flash a panel.
    if (openId) setOpenId(id);
    else enterTimer.current = setTimeout(() => setOpenId(id), 110);
  };

  const hoverLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimers();
    leaveTimer.current = setTimeout(() => setOpenId(null), 240);
  };

  // On the course pages the course group leads; everywhere else David's groups do.
  const orderedGroups = inDavidSection(pathname)
    ? MEGA_GROUPS
    : [...MEGA_GROUPS].sort(
        (a, b) => Number(b.id === "course") - Number(a.id === "course"),
      );

  const renderPanel = (g: (typeof MEGA_GROUPS)[number]) => (
    <div
      id={panelId}
      key={g.id}
      className={styles.mega}
      role="region"
      aria-label={g.label}
      onPointerEnter={() => clearTimers()}
    >
      <div className={styles.megaInner}>
        <div className={styles.megaIntro}>
          <p className={styles.megaEyebrow}>{g.label}</p>
          <p className={styles.megaBlurb}>{g.blurb}</p>
          {g.cta ? (
            <Link href={g.cta.href} className={styles.megaCta} onClick={close}>
              {g.cta.label} <span aria-hidden="true">→</span>
            </Link>
          ) : null}
          {g.footnote ? (
            <p className={styles.megaFootnote}>
              {g.footnote.lead}{" "}
              <Link href={g.footnote.href} onClick={close}>
                {g.footnote.label}
              </Link>
            </p>
          ) : null}
        </div>

        <ul className={styles.megaLinks}>
          {g.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={styles.megaLink} onClick={close}>
                <span className={styles.megaLinkLabel}>{l.label}</span>
                <span className={styles.megaLinkHint}>{l.hint}</span>
              </Link>
            </li>
          ))}
        </ul>

        {g.id === "david" ? (
          <Link href="/music" className={styles.megaFeature} onClick={close}>
            <span className={styles.covers} aria-hidden="true">
              {COVERS.map((c, i) => (
                <Image
                  key={c.src}
                  src={c.src}
                  alt={c.alt}
                  width={120}
                  height={120}
                  className={styles.coverThumb}
                  style={{ "--n": i } as React.CSSProperties}
                />
              ))}
            </span>
            <span className={styles.featureTitle}>9 free albums</span>
            <span className={styles.featureText}>
              Gospel, Broadway, country, Christmas and more.
            </span>
          </Link>
        ) : g.id === "course" ? (
          <div className={styles.megaFeature} aria-label="Course at a glance">
            <ul className={styles.glance}>
              <li>
                <strong>10</strong> lessons
              </li>
              <li>
                <strong>Free</strong> to take
              </li>
              <li>
                <strong>Your</strong> own pace
              </li>
            </ul>
            <span className={styles.featureText}>
              Finish all ten and you receive a certificate.
            </span>
          </div>
        ) : (
          <div className={styles.megaFeature} aria-label="Good to know">
            <span className={styles.featureTitle}>No set prices</span>
            <span className={styles.featureText}>
              Every event is different, so David quotes each one personally
              after hearing about your audience.
            </span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={styles.megaRoot}
      onPointerLeave={hoverLeave}
      onBlur={(e) => {
        if (
          !e.relatedTarget ||
          !rootRef.current?.contains(e.relatedTarget as Node)
        )
          close();
      }}
    >
      <nav className={styles.links} aria-label="Main">
        {orderedGroups.map((g) => {
          const current = g.match.some(
            (m) => pathname === m || pathname.startsWith(`${m}/`),
          );
          const isOpen = openId === g.id;
          return (
            <Fragment key={g.id}>
              <span
                className={styles.triggerGroup}
                data-open={isOpen ? "" : undefined}
                onPointerEnter={(e) => hoverOpen(g.id, e)}
              >
                {/* The label is a real link to the section's main page... */}
                <Link
                  href={g.href}
                  className={styles.trigger}
                  aria-current={
                    current
                      ? pathname === g.href
                        ? "page"
                        : "true"
                      : undefined
                  }
                  onClick={close}
                >
                  {g.label}
                </Link>
                {/* ...and the arrow opens the panel (hover opens it too, for a mouse). */}
                <button
                  type="button"
                  className={styles.caretButton}
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? panelId : undefined}
                  aria-label={`${g.label} menu`}
                  onClick={() => (isOpen ? close() : setOpenId(g.id))}
                >
                  <svg
                    className={styles.caret}
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2.5 4.5 6 8l3.5-3.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </span>
              {isOpen ? renderPanel(g) : null}
            </Fragment>
          );
        })}
      </nav>
    </div>
  );
}

const CLOSE_MS = 340;

/** The phone/tablet menu: a labelled button that opens a full-screen sheet. */
export function MenuButton() {
  const pathname = usePathname();
  // "closing" keeps the sheet mounted just long enough to play its exit animation.
  const [phase, setPhase] = useState<"closed" | "open" | "closing">("closed");
  const mounted = phase !== "closed";
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const close = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setPhase("closed");
      return;
    }
    setPhase("closing");
    timerRef.current = setTimeout(() => setPhase("closed"), CLOSE_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const opener = openerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !sheetRef.current) return;
      const focusable = sheetRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (focusable.length === 0) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [mounted, close]);

  const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        className={styles.menuButton}
        aria-haspopup="dialog"
        aria-expanded={phase === "open"}
        onClick={() => setPhase("open")}
      >
        <Icon name="menu" size={22} />
        <span>Menu</span>
      </button>

      {mounted
        ? createPortal(
            <div
              ref={sheetRef}
              className={
                phase === "closing"
                  ? `${styles.sheet} ${styles.sheetClosing}`
                  : styles.sheet
              }
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
            >
              <div className={styles.sheetTop} style={stagger(0)}>
                <span className={styles.sheetTitle}>Menu</span>
                <button
                  ref={closeRef}
                  type="button"
                  className={styles.closeButton}
                  onClick={close}
                >
                  <Icon name="close" size={22} />
                  <span>Close</span>
                </button>
              </div>

              <nav className={styles.sheetNav} aria-label="Main">
                {NAV_ITEMS.map((item, i) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={styles.sheetLink}
                    style={stagger(i + 1)}
                    aria-current={
                      isCurrent(pathname, item.href) ? "page" : undefined
                    }
                    onClick={close}
                  >
                    <span className={styles.sheetLabel}>{item.label}</span>
                    <span className={styles.sheetHint}>{item.hint}</span>
                  </Link>
                ))}
              </nav>

              <div
                className={styles.sheetAccount}
                style={stagger(NAV_ITEMS.length + 1)}
              >
                <p className={styles.sheetAccountTitle}>
                  For students of the course
                </p>
                <Link
                  href={SIGN_IN.href}
                  className={styles.sheetGhost}
                  onClick={close}
                >
                  {SIGN_IN.label}
                </Link>
                <Link
                  href={CREATE_ACCOUNT.href}
                  className={styles.sheetPrimary}
                  onClick={close}
                >
                  {CREATE_ACCOUNT.label}
                </Link>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
