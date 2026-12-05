import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { updateBookingStatusAction } from "@/actions/admin-booking";
import { BOOKING_STATUSES, BOOKING_STATUS_LABELS, type BookingStatus } from "@/lib/booking";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Booking Requests · Admin · Kingdom Culture Academy" };

const PAGE_SIZE = 25;

type Filter = BookingStatus | "all";
type SearchParams = { status?: string; page?: string };

function parseFilter(value: string | undefined): Filter {
  if (value === "all") return "all";
  return (BOOKING_STATUSES as readonly string[]).includes(value ?? "") ? (value as BookingStatus) : "new";
}

function statusClass(status: string): string {
  if (status === "new") return styles.statusNew;
  if (status === "booked") return styles.statusBooked;
  if (status === "closed") return styles.statusClosed;
  return styles.statusContacted;
}

export default async function AdminBookingsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const filter = parseFilter(params.status);
  const page = Math.max(1, Number(params.page) || 1);
  const where = filter === "all" ? {} : { status: filter };

  const [inquiries, total, newCount] = await Promise.all([
    prisma.bookingInquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.bookingInquiry.count({ where }),
    prisma.bookingInquiry.count({ where: { status: "new" } }),
  ]);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const filterLink = (value: Filter) => `/admin/bookings?status=${value}`;
  const pageLink = (value: number) => `/admin/bookings?status=${filter}&page=${value}`;

  return (
    <div>
      <h1 className={styles.title}>Booking Requests</h1>
      <p className={styles.subtitle}>
        Requests from the public Book David form. Each one is also emailed to the booking inbox. Update the status as you
        follow up.
      </p>

      <div className={styles.filterRow}>
        {BOOKING_STATUSES.map((s) => (
          <Link key={s} href={filterLink(s)} className={filter === s ? styles.filterActive : styles.filterLink}>
            {BOOKING_STATUS_LABELS[s]}
            {s === "new" && newCount > 0 ? <span className={styles.badge}>{newCount}</span> : null}
          </Link>
        ))}
        <Link href={filterLink("all")} className={filter === "all" ? styles.filterActive : styles.filterLink}>
          All
        </Link>
      </div>

      <div className={styles.list}>
        {inquiries.map((q) => (
          <article key={q.id} className={styles.card}>
            <header className={styles.cardHead}>
              <div>
                <div className={styles.name}>{q.name}</div>
                <div className={styles.org}>{q.organization}</div>
              </div>
              <div className={styles.headRight}>
                <span className={`${styles.status} ${statusClass(q.status)}`}>
                  {BOOKING_STATUS_LABELS[q.status as BookingStatus] ?? q.status}
                </span>
                <span className={styles.date}>{formatDate(q.createdAt)}</span>
              </div>
            </header>

            <dl className={styles.details}>
              <div>
                <dt>Interested in</dt>
                <dd>{q.interest}</dd>
              </div>
              <div>
                <dt>Event type</dt>
                <dd>{q.eventType}</dd>
              </div>
              <div>
                <dt>Participants</dt>
                <dd>{q.participants}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{q.location}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${q.email}`} className={styles.link}>
                    {q.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${q.phone.replace(/[^\d+]/g, "")}`} className={styles.link}>
                    {q.phone}
                  </a>
                </dd>
              </div>
            </dl>

            {q.message ? <p className={styles.message}>{q.message}</p> : null}

            <form action={updateBookingStatusAction.bind(null, q.id)} className={styles.statusForm}>
              <label htmlFor={`status-${q.id}`}>Status</label>
              <select id={`status-${q.id}`} name="status" defaultValue={q.status} className={styles.select}>
                {BOOKING_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {BOOKING_STATUS_LABELS[s]}
                  </option>
                ))}
              </select>
              <button type="submit" className={styles.save}>
                Save
              </button>
              <a
                href={`mailto:${q.email}?subject=${encodeURIComponent(`Your booking request: ${q.interest}`)}`}
                className={styles.reply}
              >
                Reply by email
              </a>
            </form>
          </article>
        ))}
        {inquiries.length === 0 ? (
          <div className={styles.empty}>No {filter === "all" ? "" : `${BOOKING_STATUS_LABELS[filter].toLowerCase()} `}requests.</div>
        ) : null}
      </div>

      {totalPages > 1 ? (
        <div className={styles.pagination}>
          <Link
            href={pageLink(Math.max(1, page - 1))}
            aria-disabled={page <= 1}
            className={page <= 1 ? styles.pageButtonDisabled : styles.pageButton}
          >
            ← Previous
          </Link>
          <span className={styles.pageStatus}>
            Page {page} of {totalPages}
          </span>
          <Link
            href={pageLink(Math.min(totalPages, page + 1))}
            aria-disabled={page >= totalPages}
            className={page >= totalPages ? styles.pageButtonDisabled : styles.pageButton}
          >
            Next →
          </Link>
        </div>
      ) : null}
    </div>
  );
}
