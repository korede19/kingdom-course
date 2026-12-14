import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/format";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Newsletter · Admin · Kingdom Culture Academy" };

const PAGE_SIZE = 50;

export default async function AdminSubscribersPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const active = { confirmedAt: { not: null }, unsubscribedAt: null } as const;

  const [subscribers, confirmed, pending, unsubscribed] = await Promise.all([
    prisma.newsletterSubscriber.findMany({
      where: active,
      orderBy: { confirmedAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.newsletterSubscriber.count({ where: active }),
    prisma.newsletterSubscriber.count({ where: { confirmedAt: null } }),
    prisma.newsletterSubscriber.count({ where: { unsubscribedAt: { not: null } } }),
  ]);
  const totalPages = Math.max(1, Math.ceil(confirmed / PAGE_SIZE));

  return (
    <div>
      <h1 className={styles.title}>Newsletter</h1>
      <p className={styles.subtitle}>
        People who signed up and confirmed their email. Download the list to use in your email tool. Only confirmed,
        still-subscribed people are included.
      </p>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <div className={styles.statValue}>{confirmed.toLocaleString()}</div>
          <div className={styles.statLabel}>Subscribed</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statValue}>{pending.toLocaleString()}</div>
          <div className={styles.statLabel}>Awaiting confirmation</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statValue}>{unsubscribed.toLocaleString()}</div>
          <div className={styles.statLabel}>Unsubscribed</div>
        </div>
      </div>

      <a href="/admin/subscribers/export" className={styles.download}>
        Download list (CSV)
      </a>

      {subscribers.length === 0 ? (
        <p className={styles.empty}>No confirmed subscribers yet.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Email</th>
              <th>Signed up from</th>
              <th>Confirmed</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.map((s) => (
              <tr key={s.id}>
                <td>{s.email}</td>
                <td>{s.source === "music" ? "Music page" : "Home page"}</td>
                <td>{s.confirmedAt ? formatDate(s.confirmedAt) : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {totalPages > 1 ? (
        <div className={styles.pager}>
          {page > 1 ? <Link href={`/admin/subscribers?page=${page - 1}`}>← Newer</Link> : null}
          <span>
            Page {page} of {totalPages}
          </span>
          {page < totalPages ? <Link href={`/admin/subscribers?page=${page + 1}`}>Older →</Link> : null}
        </div>
      ) : null}
    </div>
  );
}
