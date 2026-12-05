# Coy Discover

A mobile-first dating discovery demo built with Next.js 15, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Prisma, and SQLite.

## Live deployment
- **Production website:** https://coy-discover-sam-clover.vercel.app

## Local setup
```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```
Open http://localhost:3000. Home is intentionally blank; Discover contains the swipe feed; Matches contains mutual matches only.

## Demo
- 32 fictional sample profiles; 10 have private seeded incoming likes.
- Right swipe / Like saves a like; left swipe / Pass saves a pass.
- A match is created only when both sides like each other.
- Incoming likes are never exposed by the feed or matches APIs.
- Swipes and matches persist in the configured database.
- Demo user ID is fixed to `coy-demo-user`; no authentication is included.

## API
- `GET /api/feed`: profiles not previously swiped on.
- `POST /api/swipe`: JSON `{ "profileId": "...", "action": "like" | "pass" }`.
- `GET /api/matches`: mutual matches only.

## Deployment notes
The included SQLite configuration is for local development. Vercel's serverless filesystem is ephemeral; configure a hosted persistent database (for example Neon PostgreSQL or Turso/libSQL) and update the Prisma datasource/provider before using this as a deployed interactive app. Set `DATABASE_URL` in Vercel Environment Variables. The seeded people are fictional demo data and the photo URLs are remote sample portraits.

Before a public launch, add real authentication, age/safety checks, rate limiting, reporting/blocking, moderation, and privacy/legal policies.
