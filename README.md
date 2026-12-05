# ShemFlix — Movie Streaming MVP

A Next.js + TypeScript + Prisma + PostgreSQL starter designed for deployment as a full-stack web service on Render.

## Included
- Netflix-inspired responsive homepage and movie catalog demo
- Register/login with bcrypt password hashing and signed HTTP-only session cookies
- PostgreSQL schema for users, movies, plans, subscriptions and payments
- Membership plan page and checkout setup screen
- Admin dashboard and protected movie-creation API
- Protected Cloudflare Stream token endpoint (requires active subscription)
- Render Blueprint starter (`render.yaml`)

## Important production status
This is a working MVP foundation, **not yet a live paid streaming business**. Real checkout is intentionally disabled until PayWay merchant credentials are issued and the server integration, webhook signature/transaction verification and reconciliation are implemented and tested against your merchant's current PayWay API specification. The browser return URL must never grant membership. Do not manually mark payments paid based on client input.

The checkout page shows ABA Pay/KHQR and Visa/Mastercard as intended methods, but does not collect money yet. PayWay documents online payment acceptance for ABA KHQR and credit/debit cards, including international card sources. Merchant approval and production credentials are required.

## Local setup
Requirements: Node.js 20+, npm, PostgreSQL.

```bash
cp .env.example .env
# Edit DATABASE_URL and SESSION_SECRET
npm install
npx prisma db push
npm run db:seed
npm run dev
```
Open http://localhost:3000.

To create the first admin, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` before running `npm run db:seed`. Do not use a weak password. The seed command promotes the configured email to ADMIN.

## Render deployment
1. Push this folder to a private GitHub repository.
2. In Render choose **New → Blueprint** and connect that repository, or create a PostgreSQL database and a Node Web Service manually.
3. If using the Blueprint, review resource plans and environment variables before applying. Render may require changing the database resource type to its managed PostgreSQL resource in the dashboard; if Blueprint validation rejects the database block, create PostgreSQL separately and set `DATABASE_URL` on the web service to its Internal Database URL.
4. Build command: `npm install && npx prisma generate && npx prisma db push && npm run build`
5. Start command: `npm start`
6. Set `SESSION_SECRET` to a unique random 32+ character value. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD`, then run `npm run db:seed` once using the service shell or a one-off job.
7. Set PayWay and Cloudflare credentials only after receiving them. Never commit `.env` or expose secret values in `NEXT_PUBLIC_*` variables.

For production, prefer a paid Render web service and managed PostgreSQL with backups. Avoid ephemeral/free resources for a paid streaming service.

## Add a movie
After logging in as an admin, send a POST request to `/api/admin/movies` with the admin session cookie and JSON:

```json
{
  "title": "Licensed Film Title",
  "slug": "licensed-film-title",
  "synopsis": "A short description.",
  "posterUrl": "https://your-cdn.example/poster.jpg",
  "backdropUrl": "https://your-cdn.example/backdrop.jpg",
  "year": 2025,
  "genre": "Drama",
  "streamUid": "CLOUDFLARE_STREAM_UID",
  "featured": true
}
```

Only upload or stream films for which you own distribution rights or have a valid license.

## Video setup
1. Create a Cloudflare Stream account and upload licensed video content.
2. Store the returned Stream UID in `Movie.streamUid`.
3. Configure `CLOUDFLARE_ACCOUNT_ID` and a least-privilege `CLOUDFLARE_STREAM_TOKEN`.
4. The protected endpoint `/api/stream/:movieId` issues a time-limited playback token only for signed-in members with an active subscription.
5. Connect a client HLS player to the returned `playbackUrl` (for example, hls.js on browsers without native HLS support). The demo movie cards do not include licensed playback URLs.

## Payment integration checklist
- Apply for an ABA PayWay merchant account and sandbox credentials.
- Confirm the enabled channels, settlement currencies, international card acceptance, refund and recurring-payment terms with ABA.
- Implement the exact current PayWay payment creation API using server-only credentials and the required request signature/hash.
- Persist a pending `Payment` record before redirecting/showing QR.
- Receive PayWay HTTPS webhook; verify authenticity and then call the PayWay transaction-status/check API as required.
- Match merchant transaction ID, amount and currency with the pending record; process idempotently; only then create/extend a subscription.
- Add cancellation, expiry, refund, failed-payment and reconciliation flows.
- Test in sandbox before production approval.

PayWay developer docs: https://developer.payway.com.kh/overview

## Security and launch checklist
- Add rate limiting and bot protection to authentication and payment endpoints.
- Add email verification and password reset.
- Add CSRF protection for state-changing requests and stricter origin checks.
- Add admin UI for create/edit/delete, user moderation and payment reconciliation.
- Add audit logs, backups, monitoring, privacy policy, terms and refund policy.
- Configure custom domain, HTTPS and transactional email.
- Confirm privacy/data-protection and content licensing requirements in every target market.

## Known MVP limitations
- Demo catalog is illustrative until you add licensed movies to the database.
- The checkout route is a safe setup placeholder, not a payment form.
- Plan display currently uses starter values in `lib/plans.ts`; synchronize to DB plans before launch.
- Admin movie API is protected by role check but needs CSRF/rate limiting and a full admin form before public production use.
- Stream endpoint returns a playback URL; integrate an HLS player UI before launch.
