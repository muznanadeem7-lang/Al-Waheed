# AL WAHEED STORES — E-Commerce Platform

Full e-commerce site for AL WAHEED STORES, a cosmetics/beauty & personal care retailer in Multan, Pakistan (est. 1969).

- Functional/business spec: [`docs/ALWAHEED_STORES_BUILD_BRIEF.md`](docs/ALWAHEED_STORES_BUILD_BRIEF.md) — treat as authoritative for scope, data model, and business rules.
- Original data handoff notes: [`docs/README_HANDOFF.md`](docs/README_HANDOFF.md)
- Design reference mockup: the client's self-built `alwaheed_interactive_preview.html` (shared in chat, not checked into this repo — it's a static demo with a large embedded logo image, not real app code). Ask the developer/chat history if you need to see it again; the useful parts (colors, hero layout, product card hover, cart drawer UX) are already captured in the build brief's Section 3.

## Stack

- **Frontend:** React + Vite + TypeScript, Tailwind CSS v4, React Router, Framer Motion, Zustand
- **Backend:** Node + Express + TypeScript
- **Database:** PostgreSQL + Prisma ORM
- **Note:** the build brief's Section 7 recommends Next.js — this project uses React (Vite) + Express instead, by deliberate choice (see project memory / conversation history). PostgreSQL, Prisma, and Tailwind were kept as recommended.

## Project structure

```
/client   → React + Vite storefront & admin UI
/server   → Express API + Prisma schema/migrations
/docs     → brand brief, handoff notes, design mockup reference
/data     → (gitignored) product Excel files, added when received from client
/images   → (gitignored) product images, added when received from client
```

## Local setup

### Prerequisites
- Node.js 20+
- PostgreSQL running locally (this project was set up against a native Windows PostgreSQL 18 service, not Docker)

### Server

```
cd server
npm install
cp .env.example .env   # then fill in DATABASE_URL with your local Postgres credentials
npm run prisma:migrate  # creates the alwaheed database schema
npm run dev              # starts the API on http://localhost:4000
```

### Client

```
cd client
npm install
npm run dev   # starts the storefront on http://localhost:5173 (proxies /api to the server)
```

Visit `http://localhost:5173/style-guide` to check the design tokens (colors, type, product card hover) against the brand brief.

## Build phases (from the brief, Section 9)

1. **Project scaffold** — ✅ done (this commit)
2. **Data import pipeline** — blocked until client provides the 14 Excel files + product images
3. Storefront core
4. Cart & checkout
5. Admin panel
6. Full catalog import
7. Polish & QA
8. Local run handoff

Check in before moving to the next phase, per the brief's own instruction.
