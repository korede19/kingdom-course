import Link from "next/link";
import {
  BrandLink,
  MegaNav,
  MenuButton,
  SkipLink,
} from "@/components/PrimaryNav";
import { FOOTER_ITEMS } from "@/lib/nav";
import { rv } from "@/lib/reveal";
import { GiveBandSlot } from "@/components/GiveBandSlot";
import { PHONE } from "@/lib/site";
import { BookBar } from "./BookBar";
import { SiteMotion } from "./SiteMotion";
import styles from "./site.module.css";

/** Shared chrome for the public marketing pages (/about, /music, /past-events, /contact). */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.shell} data-site="">
      <SiteMotion />
      <SkipLink />
      <header className={styles.nav}>
        <BrandLink className={styles.wordmark} />
        <MegaNav />
        <div className={styles.navActions}>
          <Link href="/support" className={styles.navGive}>
            <span aria-hidden="true">♥</span> Give
          </Link>
          <Link href="/contact" className={styles.navCta}>
            Book David
          </Link>
          <MenuButton />
        </div>
        <div className={styles.progress} aria-hidden="true" />
      </header>

      <main id="content">{children}</main>

      <GiveBandSlot />

      <footer className={styles.footer}>
        <div className={styles.footerTop} {...rv(0)}>
          <div>
            <div className={styles.footerBrand}>David Dixon</div>
            <p className={styles.footerLine}>
              The SingInspirationalist · Keynote speaker, singer and author
            </p>
            <p className={styles.footerLine}>
              <a href={`tel:${PHONE.tel}`}>{PHONE.display}</a>
            </p>
          </div>
          <nav aria-label="Footer">
            {FOOTER_ITEMS.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} David Dixon · The SingInspirationalist</span>
          <nav aria-label="Legal">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </div>
      </footer>
      <BookBar />
    </div>
  );
}
