# TAKSH Backend API

Express.js + TypeScript + Prisma + PostgreSQL (Neon) backend built from the **TAKSH backend developer document**.

## Database Schema (8 Tables)
`users`, `programmes`, `lessons`, `enrolments`, `payments`, `submissions`, `certificates`, `enquiries` — all money stored in **paise** (whole integers) and timestamps stored in **UTC**.

## Setup
```bash
cd backend
cp .env.example .env
# Fill in DATABASE_URL (Neon PostgreSQL), JWT_SECRET, FILE_SIGNING_SECRET, SMTP_*, and RAZORPAY_*

npm install
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
npm run dev
```

API runs at `http://localhost:4000/api/v1`.

## Security Rules Enforced
- Fees always come from the `programmes` table in PostgreSQL (never trusted from the browser).
- Programmes unlock only after a valid HMAC SHA-256 `POST /api/v1/payments/webhook` event (idempotent).
- Passwords hashed with `bcryptjs` (cost 12); HTTP-only session cookies; rate-limited `/auth/*` endpoints.
- Server-side `admin` role check on every `/api/v1/admin/*` route.
- Private file downloads served through short-lived HMAC-signed URLs (`GET /api/v1/files/:token`).
- Programmes are archived instead of deleted.
- Returned assignments keep earlier attempts as separate rows in `submissions`.

## Daily Backups
Schedule a daily `pg_dump` cron job (or enable automated point-in-time recovery / daily snapshots in Neon).
