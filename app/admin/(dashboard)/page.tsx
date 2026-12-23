import type { Metadata } from "next";
import Link from "next/link";
import { getOverviewStats } from "@/lib/admin-stats";
const formatCents = (cents: number) => `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
import { Icon } from "@/components/Icon";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Admin Overview · Keynote Concert" };

export default async function AdminOverviewPage() {
  const stats = await getOverviewStats();

  return (
    <div>
      <h1 className={styles.title}>Overview</h1>
      <p className={styles.subtitle}>Gifts, booking requests and newsletter subscribers.</p>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.statIconGreen}`}>
            <Icon name="heart" size={22} color="#123B36" />
          </div>
          <div className={styles.statBody}>
            <div className={styles.statValue}>{formatCents(stats.donationTotalCents)}</div>
            <div className={styles.statLabel}>Donations</div>
            <div className={styles.statMeta}>{stats.donationCount} gift{stats.donationCount === 1 ? "" : "s"}</div>
          </div>
        </div>
        <Link href="/admin/bookings" className={styles.statCard} style={{ textDecoration: "none", color: "inherit" }}>
          <div className={`${styles.statIcon} ${styles.statIconGold}`}>
            <Icon name="mail" size={22} color="#A85F1E" />
          </div>
          <div className={styles.statBody}>
            <div className={styles.statValue}>{stats.newBookings.toLocaleString()}</div>
            <div className={styles.statLabel}>New Booking Requests</div>
            <div className={styles.statMeta}>{stats.newBookings === 0 ? "All caught up" : "Waiting for a reply"}</div>
          </div>
        </Link>
        <Link href="/admin/subscribers" className={styles.statCard} style={{ textDecoration: "none", color: "inherit" }}>
          <div className={`${styles.statIcon} ${styles.statIconGreen}`}>
            <Icon name="heart" size={22} color="#123B36" />
          </div>
          <div className={styles.statBody}>
            <div className={styles.statValue}>{stats.subscribers.toLocaleString()}</div>
            <div className={styles.statLabel}>Newsletter Subscribers</div>
            <div className={styles.statMeta}>Confirmed emails</div>
          </div>
        </Link>
      </div>
    </div>
  );
}
