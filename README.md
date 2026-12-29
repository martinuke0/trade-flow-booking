# Trade Flow Booking

Practical, easy-to-deploy booking platform for home service trades where **demand exceeds supply** across America.

## The Opportunity (Real Data)
- Garage door repair: openings in 374 of 386 US towns. High CPC ($40+).
- AC repair / HVAC: massive gaps in older housing markets (Michigan, Pennsylvania, Ohio, Florida).
- Plumbing, water heaters, roof repair: chronic shortages. BLS projects hundreds of thousands of unfilled trade jobs by 2030.
- Rust Belt and older-housing states have low contractor density per housing unit.

People search Google for these services constantly. Local providers are thin, slow to respond, or booked out weeks.

## What This Solves
A clean booking system that lets local providers list availability, take deposits, and get booked instantly. You can run it as:
- A marketplace connecting homeowners to vetted local techs
- White-label software sold to existing trade companies
- Lead gen + booking tool focused on high-gap geographies

## Tech Stack (KISS + Enterprise Ready)
- Next.js 14 (App Router)
- TypeScript
- Prisma + PostgreSQL
- NextAuth or simple JWT
- Tailwind CSS
- Docker Compose for local/prod
- Stripe for payments (ready)

Easy to deploy on Railway, Render, Fly.io, or VPS.

## Quick Start
```bash
git clone https://github.com/martinuke0/trade-flow-booking
cd trade-flow-booking
cp .env.example .env
# fill DATABASE_URL, NEXTAUTH_SECRET, etc.
docker compose up -d
npm install
npx prisma migrate dev
npm run dev
```

## Action Plan: Start Making Money

### Phase 1: Validate in 1 Market (Week 1-2)
1. Pick a high-gap town from Town Demand data (e.g. AC repair in New Brunswick NJ, garage door in Fort Lauderdale FL, or any Midwest city with old housing).
2. Call 10 local HVAC/plumbing/garage door companies. Offer free booking software for 30 days in exchange for being listed.
3. Run Google Ads or local Facebook ads targeting "AC repair near me" / "garage door repair" in that city. Land on your booking page.
4. Goal: 5 paying jobs in 14 days.

### Phase 2: Monetize (Week 3-6)
- Charge providers $99-299/month for the platform + priority placement.
- Or take 8-12% booking fee.
- Or sell leads at $15-40 each (high intent searches).
- Add SMS reminders (Twilio) — big value for trades.

### Phase 3: Expand Geographies
- Target states with worst contractor density: Michigan, Pennsylvania, Ohio, Minnesota for cold-climate HVAC/plumbing.
- Florida, Texas, Arizona for AC/garage doors.
- Use Town Demand free data to pick next 3 towns with scores >50 and low leader reviews.

### Unit Economics (Realistic)
- Customer acquisition: $20-50 via Google Ads (high CPC but high job value $300-2000).
- Job value to provider: $400 average.
- Your take: $40-80 per job or $150/mo SaaS.
- Break-even: 20-30 active providers or 100 jobs/month.

## Architecture
```
/app          → Next.js routes (public booking, provider dashboard, admin)
/prisma       → schema + migrations
/lib          → auth, db, utils
/components   → reusable UI
docker-compose.yml
```

Clean, modular, no over-engineering. Add features only when revenue demands it.

## Next Steps
1. Deploy to Railway/Render in 10 minutes.
2. Add Stripe.
3. Pick your first city and start calling providers this week.
4. Track every lead → booking conversion.

Built to solve real shortages, not theoretical problems. Ship it.
