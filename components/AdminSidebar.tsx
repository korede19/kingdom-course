"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminLogoutAction } from "@/actions/admin-auth";
import { LogoMark } from "@/components/Logo";
import { Icon } from "@/components/Icon";
import { initials } from "@/lib/format";
import styles from "./AdminSidebar.module.css";

export function AdminSidebar({ adminName }: { adminName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className={styles.topbar}>
        <Link href="/admin" className={styles.topbarBrand}>
          <LogoMark size={30} color="var(--color-gold)" />
          <span className={styles.topbarBrandName}>Admin Console</span>
        </Link>
        <button
          type="button"
          className={styles.menuButton}
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <Icon name="menu" size={22} color="#f7efdc" />
        </button>
      </div>

      {open ? <div className={styles.overlay} onClick={() => setOpen(false)} /> : null}

      <aside className={open ? `${styles.sidebar} ${styles.sidebarOpen}` : styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <Link href="/admin" className={styles.brand}>
            <LogoMark size={34} color="var(--color-gold)" />
            <span className={styles.brandName}>Admin Console</span>
          </Link>
          <button
            type="button"
            className={styles.closeButton}
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <Icon name="close" size={20} color="#b9cfc7" />
          </button>
        </div>

        <nav className={styles.nav}>
          <Link href="/admin" className={pathname === "/admin" ? styles.navItemActive : styles.navItem}>
            <span className={styles.navIcon}>
              <Icon name="grid" size={18} />
            </span>
            Overview
          </Link>
          <Link
            href="/admin/orders"
            className={pathname.startsWith("/admin/orders") ? styles.navItemActive : styles.navItem}
          >
            <span className={styles.navIcon}>
              <Icon name="cart" size={18} />
            </span>
            Orders
          </Link>
          <Link
            href="/admin/passport-applications"
            className={pathname.startsWith("/admin/passport-applications") ? styles.navItemActive : styles.navItem}
          >
            <span className={styles.navIcon}>
              <Icon name="passport" size={18} />
            </span>
            Passports
          </Link>
          <Link
            href="/admin/bookings"
            className={pathname.startsWith("/admin/bookings") ? styles.navItemActive : styles.navItem}
          >
            <span className={styles.navIcon}>
              <Icon name="mail" size={18} />
            </span>
            Bookings
          </Link>
          <Link
            href="/admin/subscribers"
            className={pathname.startsWith("/admin/subscribers") ? styles.navItemActive : styles.navItem}
          >
            <span className={styles.navIcon}>
              <Icon name="heart" size={18} />
            </span>
            Newsletter
          </Link>
          <Link
            href="/admin/security"
            className={pathname.startsWith("/admin/security") ? styles.navItemActive : styles.navItem}
          >
            <span className={styles.navIcon}>
              <Icon name="lock" size={18} />
            </span>
            Security
          </Link>
        </nav>

        <div className={styles.spacer} />

        <div className={styles.profile}>
          <div className={styles.avatar}>{initials(adminName)}</div>
          <div className={styles.profileInfo}>
            <div className={styles.profileName}>{adminName}</div>
            <form action={adminLogoutAction}>
              <button type="submit" className={styles.logout}>
                <Icon name="logout" size={14} color="#8FAFA6" />
                Log Out
              </button>
            </form>
          </div>
        </div>
      </aside>
    </>
  );
}
