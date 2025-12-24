# weFund

A full-stack donation commerce platform where donors can browse curated campaigns, bundle multiple pledges in a cart, and checkout with Stripe-style intents. Admins manage campaigns, track platform contributions, and export donation data.

## Tech Stack

- **Frontend:** React 18 (Vite), React Router, Context API, Axios
- **Backend:** Node.js, Express, MongoDB (Mongoose)
- **Auth:** JWT (httpOnly cookies) with role-based guards (donor/admin)
- **Payments:** Stripe PaymentIntent flow with automatic mock fallback when no key is provided

## Project Structure

```
/backend
  server.js
  package.json
  src/config|models|controllers|routes|middleware|utils|seed
/frontend
  package.json
  src/api|components|pages|context|styles
README.md
```

## Prerequisites

- Node.js 18+
- npm 9+
- MongoDB running locally or via connection string
- Stripe test keys (or leave unset to use the mock flow)

## Backend Setup

1. Install dependencies
   ```bash
   cd backend
   npm install
   ```
2. Copy the environment template and fill values
   ```bash
   cp .env.example .env
   # update MONGO_URI, JWT_SECRET, STRIPE_SECRET_KEY, CLIENT_URL
   ```
3. Seed the initial admin account and demo campaigns
   ```bash
   npm run seed:admin
   ```
   - Defaults: **admin@wefund.com / AdminPass123** (override with `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`).
- This seeds 20+ Nepal-focused campaigns. The backend also auto-seeds them on startup if the database is empty.
4. Start the API
   ```bash
   npm run dev
   ```
   The server listens on `PORT` (default 5000).

## Frontend Setup

1. Install dependencies
   ```bash
   cd frontend
   npm install
   ```
2. Copy env template and set backend + Stripe publishable keys
   ```bash
   cp .env.example .env
   # VITE_API_BASE_URL should point to the backend (e.g. http://localhost:5000)
   ```
3. Run the Vite dev server
   ```bash
   npm run dev
   ```
   Vite serves the SPA on `http://localhost:5173` and proxies `/api` to the backend during development.

## Running the Platform

- Backend: `cd backend && npm run dev`
- Frontend: `cd frontend && npm run dev`
- Visit `http://localhost:5173`
- Login with the seeded admin account to access `/admin`
- Regular donors can self-register via `/register`

## Stripe Notes

- When `STRIPE_SECRET_KEY` is provided the backend creates real test-mode PaymentIntents.
- Without a key the API returns deterministic mock intent IDs and still drives the same checkout/confirmation flow.

## Key Features

- JWT auth with donor/admin roles, protected API routes, and React guarded routes.
- Registration captures donor profile basics (name, email, phone, address) for richer records.
- Campaign browsing with search, filters, sorting, load-more pagination, and rich detail pages.
- Donation cart supporting multiple campaigns, anonymous flags, custom notes, and recurring intent markers.
- Checkout flow that creates Stripe intents, records donations, clears cart, and generates a thank-you receipt.
- Donor dashboard with history, totals, and printable receipts.
- Admin dashboard for stats, campaign CRUD, donation exports, and **platform donations** that clearly label weFund contributions.

## Seeding Additional Data

Use the admin dashboard to create campaigns, optionally add seed funding via the built-in platform donation tool, and export donations as CSV for finance ops.
