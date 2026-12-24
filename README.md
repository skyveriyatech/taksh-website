# TAKSH EdTech Platform — Frontend

Mobile-first Next.js (TypeScript + Tailwind CSS) frontend for **TAKSH Studies**, built from the *TAKSH EdTech Platform Technical Document*.

Includes all three interfaces in one app:
1. **Public Website** — Home, Courses (with search & filters), Course Details (syllabus, batches, enrolment request), About, Contact (live enquiry form), Policies (Privacy, Terms, Refund), Register (with email OTP step & under-18 guardian consent), Log in (with Admin 2FA demo step), and Forgot Password.
2. **Student Dashboard** — Dashboard Home, My Courses & Study Material, Class Schedule (Join button unlocks 10 minutes before start in IST), Recordings, Tests (timed test engine with auto-save, negative marking, and all 5 question types), Results, Notifications, and Profile.
3. **Admin Dashboard (10 Modules)** — Overview (counts, enquiries, audit log), Courses, Batches & Enrolment, Live Classes (auto Zoom Meeting ID & attendance modal), Question Bank (5 types, locked-question copy rule, CSV import preview), Tests Builder, Results & Written Grading (with CSV export), Students (search, block/unblock, CSV export), Notifications, and Website Content CMS.

> Note: This repository currently runs with a client-side mock store (`src/lib/store.tsx`) persisted in `localStorage` so every flow can be demoed end-to-end without a backend. It is structured to connect to the Express.js REST API under `/api/v1`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```
