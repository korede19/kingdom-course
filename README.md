# David Dixon · Keynote Concert

The public site for keynoteconcert.net: David Dixon's keynote concerts, music, booking requests, newsletter and
gifts. Built with Next.js 16 (App Router, TypeScript), Prisma + Postgres, Stripe, Resend and CSS Modules.

The free Kingdom Culture Academy course is a **separate app** (repo `kingdom-academy`) at
academy.keynoteconcert.net. This site only links to it (`NEXT_PUBLIC_ACADEMY_URL`).

## Getting started

```bash
cp .env.example .env      # then fill in DATABASE_URL and AUTH_SECRET at least
npm install
npx prisma migrate dev
npm run db:seed           # creates the admin account (prints a password once if ADMIN_PASSWORD is unset)
npm run dev
```

## What lives here

- Public pages: `app/page.tsx` (home), `app/(site)/*` (keynote concert, music, about, past events, contact,
  support, speaker sheet), `app/newsletter/*`, `app/privacy`, `app/terms`.
- Admin at `/admin`: bookings, newsletter subscribers, gifts overview, two-step login security.
- Gifts: `/support` creates a Stripe Checkout session tagged `metadata.app = "keynote"`. The webhook at
  `/api/webhooks/stripe` ignores any payment without that tag, because the Academy shares the same Stripe account.

## Deploying (Railway)

Pre-deploy command: `npx prisma migrate deploy`. Set the variables from `.env.example`. Add a Stripe webhook
endpoint for `https://keynoteconcert.net/api/webhooks/stripe` and use its signing secret as `STRIPE_WEBHOOK_SECRET`.

## Database note

This site and the Academy share one Postgres database. The Academy owns the course tables (User, Session,
LessonProgress, Order, ...); this app owns BookingInquiry and NewsletterSubscriber; Admin, AdminSession and
Donation are used by both. Use the same `AUTH_SECRET` in both apps.

Each repo has its own migration history in the shared `_prisma_migrations` table. Before adding a migration that
changes a shared table (Admin, Donation), check the other repo. Never run `prisma migrate reset` or `db push`
against this database, and take a backup before risky changes.
