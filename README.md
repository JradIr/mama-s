# Counseling booking

Next.js app for a private counseling practice. Clients request a time without an account. Only the counselor signs in.

**Stack:** Next.js (App Router) + TypeScript + Tailwind + Drizzle + Postgres on Supabase + Better Auth + Resend.

Supabase is the database host only. Do not turn on Supabase Auth, `supabase-js`, Realtime, Storage, or Edge Functions for this project.

## 1. Connect Supabase Postgres

1. Create a project at [supabase.com](https://supabase.com).
2. Open **Project Settings → Database**.
3. Copy two connection strings into `.env.local` (from `.env.example`):
   - `DATABASE_URL` — **Transaction pooler**, port `6543` (used by the app)
   - `DIRECT_URL` — **Direct** or **Session pooler**, port `5432` (used by Drizzle migrations)
4. Generate a Better Auth secret:
   - macOS/Linux: `openssl rand -base64 32`
   - Windows (PowerShell): `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`
5. Add a [Resend](https://resend.com) API key when you want emails. Until then, bookings still save; emails are skipped.

## 2. Install, migrate, seed

A first migration is already in `drizzle/`. After `.env.local` is filled in:

```bash
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

`db:seed` creates Monday–Friday 9:00–17:00 slots and the counselor login from `COUNSELOR_EMAIL` / `COUNSELOR_PASSWORD`.

## 3. What each piece owns

| Job | Owner |
|---|---|
| Postgres host | Supabase |
| Schema, migrations, queries | Drizzle |
| Counselor login | Better Auth |
| Emails | Resend |
| Pages and booking rules | Next.js |

## 4. Deploy (Vercel)

This app is a standard Next.js server deployment. Supabase stays the database; do not enable Supabase Auth.

1. Push the repo to GitHub and import it on [Vercel](https://vercel.com).
2. Set **Node.js 20** or newer.
3. Add every variable from `.env.example` in the Vercel project settings. Use the **transaction pooler** URL (`6543`) for `DATABASE_URL`.
4. Set `BETTER_AUTH_URL` to the public site origin, for example `https://your-domain.com` (no trailing slash). Keep `BETTER_AUTH_SECRET` the same value you use locally.
5. For booking emails that reach clients, verify a domain in Resend and set `EMAIL_FROM` to that domain. `onboarding@resend.dev` only delivers to your own Resend account.
6. From this machine, against the same database:

```bash
npm run db:migrate
npm run db:seed
```

7. Deploy. After the first deploy, open `/login` with the counselor email and password from seed.

Do not put `.env.local` in git. Do not use `db:push` in production; use `db:migrate`.

## Scripts

- `npm run dev` — local app
- `npm run build` — production build
- `npm run db:generate` — write SQL migrations from schema
- `npm run db:migrate` — apply migrations
- `npm run db:push` — push schema without migration files (dev only)
- `npm run db:seed` — session types, hours, counselor user
