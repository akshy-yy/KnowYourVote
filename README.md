# KnowYourVote

An interactive web app that walks you through India's election process — from registration to results. Built with React and Express.

## What it does

- **Journey Tracker** — Step-by-step voting path (Register → Verify → Vote → Results) with progress tracking
- **Voting Simulation** — Try out the EVM experience before election day
- **Polling Booth Map** — Find nearby booths across 10+ Indian cities using Leaflet
- **What-If Scenarios** — Interactive decision trees for common situations (lost voter ID, moved to a new city, etc.)
- **Results Dashboard** — 2024 Lok Sabha election data with animated charts
- **Profile & Reminders** — Smart nudges based on where you are in the process

## Stack

- **Frontend:** React (Vite), Framer Motion, Leaflet, canvas-confetti
- **Backend:** Express.js, SQLite via sql.js
- **Styling:** CSS (custom dark theme)

## Running locally

You need Node.js 18+.

```bash
# install everything
cd client && npm install
cd ../server && npm install

# start the backend (port 3001)
cd server
npm run dev

# in another terminal, start the frontend (port 5173)
cd client
npm run dev
```

Open http://localhost:5173 and you're good to go.

## Project structure

```
client/src/
  components/    → reusable UI bits (nav, modals, counters)
  context/       → global state (user, journey, accessibility)
  data/          → static data (states list, journey steps, scenarios)
  pages/         → all the screens (Home, Journey, Simulation, Map, etc.)

server/
  routes/        → API endpoints (users, journey, booths, results, simulation)
  db/            → database setup + seed data
```

## Data

Uses real 2024 Lok Sabha results (national + state-level for UP, Maharashtra, WB, TN, Bihar, Rajasthan) and 50+ polling booth locations across Delhi, Mumbai, Bangalore, Chennai, Kolkata, Hyderabad, and other cities.
