# CLAUDE.md — OneMinute

This file provides guidance for AI assistants (and developers) working in this repository.

## Project Overview

**OneMinute** is a marketplace platform that connects **experts** (programmers, financial advisors, stock market analysts, etc.) with **clients** who need real-time consultation. Billing is **per-minute** — clients start a session and pay only for the time they use.

Think of it as "Uber for expert consultations" — browse experts, start a session (chat/voice/video), and the meter runs per minute.

**Language:** Hebrew (RTL interface)

## Repository Status

MVP foundation is built. Core UI pages and components are functional. Backend API routes, auth integration, real-time communication, and payment processing are still pending.

## Directory Structure

```
OneMinute/
├── CLAUDE.md                          # AI assistant guidance (this file)
└── web/                               # Next.js web application
    ├── prisma/
    │   └── schema.prisma              # Database schema (PostgreSQL)
    ├── src/
    │   ├── app/                        # Next.js App Router pages
    │   │   ├── layout.tsx              # Root layout (Hebrew RTL)
    │   │   ├── page.tsx                # Homepage (hero, categories, CTA)
    │   │   ├── globals.css             # Global styles + theme variables
    │   │   ├── auth/
    │   │   │   ├── login/page.tsx      # Login page
    │   │   │   └── register/page.tsx   # Register page (client/expert toggle)
    │   │   └── experts/
    │   │       ├── page.tsx            # Expert listing with category filter
    │   │       └── [id]/page.tsx       # Expert profile page
    │   ├── components/
    │   │   ├── ui/                     # Reusable UI primitives
    │   │   │   ├── Avatar.tsx
    │   │   │   ├── Badge.tsx
    │   │   │   ├── Button.tsx
    │   │   │   ├── Card.tsx
    │   │   │   └── Input.tsx
    │   │   ├── layout/                 # Layout components
    │   │   │   ├── Navbar.tsx
    │   │   │   └── Footer.tsx
    │   │   ├── experts/
    │   │   │   └── ExpertCard.tsx      # Expert listing card
    │   │   └── session/
    │   │       └── SessionTimer.tsx    # Per-minute billing timer
    │   └── lib/
    │       ├── constants.ts            # Categories, pricing constants
    │       ├── format.ts               # Price/time formatting helpers
    │       └── prisma.ts               # Prisma client singleton
    ├── .env.example                    # Required environment variables
    ├── package.json
    ├── tsconfig.json
    └── next.config.ts
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript (strict mode) |
| **Styling** | Tailwind CSS v4 with custom theme variables |
| **Database** | PostgreSQL via Prisma ORM v5 |
| **Auth** | NextAuth.js (planned) |
| **Real-time** | Socket.io for chat (planned) |
| **Video/Voice** | WebRTC via 3rd-party SDK (planned) |
| **Payments** | Stripe per-minute billing (planned) |

## Build & Development

- **Language / runtime:** Node.js (LTS), TypeScript 5
- **Package manager:** npm
- **Install dependencies:** `cd web && npm install`
- **Generate Prisma client:** `cd web && npx prisma generate`
- **Build:** `cd web && npm run build`
- **Run dev server:** `cd web && npm run dev`
- **Lint:** `cd web && npm run lint`

## Testing

No test framework is configured yet. Plan to add:
- **Jest** + **React Testing Library** for component tests
- **Playwright** for E2E tests

## Code Conventions

- **Formatting:** Tailwind CSS utility classes, no CSS modules
- **Linting:** ESLint with `eslint-config-next`
- **Naming:** camelCase for variables/functions, PascalCase for components
- **UI direction:** All layouts are RTL (Hebrew). Use logical CSS properties (`me-`, `ms-`, `start`, `end`) instead of `ml-`/`mr-`/`left`/`right`
- **Commit messages:** Imperative mood, English (e.g., "Add expert profile page")
- **Components:** Functional components with TypeScript interfaces for props
- **File naming:** PascalCase for components (`Button.tsx`), camelCase for utilities (`format.ts`)

## Architecture

### Core Concepts

- **User roles:** `CLIENT`, `EXPERT`, `ADMIN` — a single User model with role-based access
- **ExpertProfile:** Linked 1:1 to User when role = EXPERT. Contains bio, categories, pricing, availability
- **Session:** A consultation between a client and expert with per-minute billing. Supports chat, voice, and video
- **Payment:** Linked 1:1 to Session. Stripe-based with per-minute metering

### Data Flow

1. Client browses experts by category/search
2. Client starts a session with an available expert
3. Timer starts, billing per minute at the expert's rate
4. Client can pause/resume/end the session at any time
5. Payment is captured at session end based on elapsed minutes

### Expert Categories

Defined in `web/src/lib/constants.ts`: PROGRAMMING, VIBE_CODING, STOCK_MARKET, FINANCIAL_ADVISORY, BUSINESS, MARKETING, DESIGN, LEGAL, OTHER

## Environment & Configuration

Required env vars (see `web/.env.example`):

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_URL` | App URL for NextAuth |
| `NEXTAUTH_SECRET` | NextAuth encryption secret |
| `GOOGLE_CLIENT_ID` | Google OAuth (optional) |
| `GOOGLE_CLIENT_SECRET` | Google OAuth (optional) |
| `STRIPE_SECRET_KEY` | Stripe server key |
| `STRIPE_PUBLISHABLE_KEY` | Stripe client key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook verification |

**Never commit `.env` files.** Use `.env.example` as reference.

## Key Files

| File | Purpose |
|------|---------|
| `CLAUDE.md` | AI assistant and developer guidance |
| `web/prisma/schema.prisma` | Database schema — all models and relations |
| `web/src/app/layout.tsx` | Root layout — sets Hebrew RTL direction |
| `web/src/app/page.tsx` | Homepage — hero section, categories, CTA |
| `web/src/lib/constants.ts` | Expert categories, pricing rules |
| `web/src/components/session/SessionTimer.tsx` | Core session timer with per-minute cost |
| `web/.env.example` | Required environment variables template |

## Pending Work (TODO)

- [ ] NextAuth configuration and API routes (`/api/auth/[...nextauth]`)
- [ ] Registration API route with password hashing
- [ ] Expert CRUD API routes
- [ ] Session management API routes (create, start, pause, end)
- [ ] Socket.io server for real-time chat
- [ ] WebRTC integration for video/voice calls
- [ ] Stripe integration for per-minute payments
- [ ] Client dashboard (active sessions, history, payments)
- [ ] Expert dashboard (availability toggle, earnings, session history)
- [ ] Admin panel
- [ ] Mobile app (React Native / Expo)

## Gotchas & Common Pitfalls

- **RTL:** Always use logical CSS properties. `me-4` = margin at the end (left in RTL), not `ml-4`
- **Prisma v5:** Using v5 (not v7) due to breaking changes in v7 around datasource config
- **Demo data:** Expert listing currently uses hardcoded demo data in the page components. Replace with Prisma queries once DB is connected
- **Font:** Using system fonts (Segoe UI, Tahoma, Arial) which support Hebrew well

## How to Update This File

This CLAUDE.md should be kept in sync with the project. Update it when:

- New dependencies or tools are added
- The directory structure changes significantly
- Build/test/lint commands change
- New conventions are established
- Architecture decisions are made
- New API routes are created
- Pending work items are completed
