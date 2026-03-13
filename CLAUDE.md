# CLAUDE.md — Oregon Care App

This file provides guidance for AI assistants working in this repository.

---

## Project Overview

Oregon Care App is a **full-stack care home management system** built with Next.js 15. It enables staff at care home organizations to manage facilities, residents, and medications, with role-based access control and multi-tenancy.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI | React 19, Tailwind CSS 4, `@tailwindcss/forms` |
| Language | TypeScript 5 (strict mode) |
| ORM | Prisma 6 |
| Database | PostgreSQL (Neon/Supabase in production, Docker locally) |
| Auth | NextAuth.js 4 with credentials provider + JWT strategy |
| Deployment | Vercel |

---

## Repository Structure

```
oregon-care-app/
├── app/                        # Next.js App Router
│   ├── globals.css             # Tailwind CSS + custom component classes
│   ├── layout.tsx              # Root layout — wraps app in AuthProvider
│   ├── page.tsx                # Home: redirects to /dashboard or /login
│   ├── login/page.tsx          # Login page (client component)
│   ├── dashboard/page.tsx      # Dashboard (server component, fetches data)
│   └── api/auth/[...nextauth]/route.ts  # NextAuth API handler
├── components/
│   ├── AuthProvider.tsx        # Thin SessionProvider wrapper
│   └── DashboardClient.tsx     # Main dashboard UI (client component)
├── lib/
│   ├── auth.ts                 # NextAuth config: credentials, callbacks
│   └── prisma.ts               # Prisma client singleton
├── prisma/
│   ├── schema.prisma           # Database schema (source of truth)
│   └── seed.ts                 # Seed data (test org, users, facilities, residents, meds)
├── scripts/
│   └── setup-cloud-db.js       # Interactive CLI for cloud DB setup
├── types/                      # Shared TypeScript type definitions
├── docker-compose.yml          # Local PostgreSQL via Docker
├── env.example                 # Template for required env vars
├── env.local.example           # Template for local dev env vars
├── next.config.js              # Minimal Next.js config
├── tailwind.config.js          # Custom color palette + forms plugin
├── tsconfig.json               # Strict TS, path alias @/* → root
└── vercel.json                 # Vercel build/deploy configuration
```

---

## Data Models (Prisma)

All models are in `prisma/schema.prisma`. Key entities:

- **Organization** — top-level tenant; owns facilities and users
- **User** — staff member; belongs to an organization; has a role
- **Facility** — a care home location; belongs to an organization
- **Resident** — a care home resident; belongs to a facility
- **Medication** — a prescription; belongs to a resident

**Enums:**
- `UserRole`: `ADMIN | MANAGER | NURSE | STAFF`
- `ResidentStatus`: `ACTIVE | DISCHARGED | DECEASED | TRANSFERRED`
- `Gender`: `MALE | FEMALE | OTHER`

**Multi-tenancy:** Every data query should be scoped by `organizationId` from the authenticated session.

**NextAuth models** (Account, Session, VerificationToken) follow the Prisma adapter schema and should not be modified manually.

---

## Authentication & Authorization

- **Provider:** Credentials (email + password). Passwords stored as bcryptjs hashes.
- **Session strategy:** JWT.
- **Custom claims in JWT:** `role`, `organizationId`, `organization` (name).
- **Session object** (`session.user`) includes: `id`, `name`, `email`, `role`, `organizationId`, `organization`.
- **Auth config:** `lib/auth.ts` — contains `authOptions` exported for use in API routes and server components.
- **Client access:** Use `useSession()` (client) or `getServerSession(authOptions)` (server).
- Data access must always be filtered by the user's `organizationId`.

---

## Environment Variables

Create `.env.local` from `env.local.example`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/oregon_care?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
NODE_ENV="development"
```

For production (Vercel), set `DATABASE_URL` to a Neon/Supabase connection string and `NEXTAUTH_URL` to the deployed URL.

**Never commit `.env.local` or any `.env*` file with real credentials.**

---

## Development Workflow

### Initial Setup

```bash
# 1. Install dependencies
npm install

# 2. Start local PostgreSQL
docker-compose up -d

# 3. Copy env template
cp env.local.example .env.local   # edit as needed

# 4. Push schema and seed database
npm run db:push
npm run db:seed
```

### Daily Development

```bash
npm run dev          # Start Next.js dev server (http://localhost:3000)
npm run db:studio    # Open Prisma Studio (http://localhost:5555)
```

### Database Changes

1. Edit `prisma/schema.prisma`
2. `npm run db:migrate` — creates a migration file (preferred for tracked changes)
   — or `npm run db:push` — pushes schema directly (useful for prototyping)
3. `npm run db:generate` — regenerate Prisma client after schema changes

**Always run `db:generate` after any schema edit before running the app.**

### Available Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint (Next.js built-in) |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to DB (no migration file) |
| `npm run db:migrate` | Create and apply migration |
| `npm run db:seed` | Seed DB with test data |
| `npm run db:studio` | Open Prisma Studio GUI |
| `npm run setup:cloud` | Interactive cloud DB setup wizard |
| `npm run vercel:deploy` | Deploy to Vercel production |
| `npm run vercel:dev` | Run Vercel dev server locally |

---

## Code Conventions

### TypeScript

- Strict mode is enabled. Do not use `any` or `// @ts-ignore` without justification.
- Path alias `@/` maps to the repository root (e.g., `import { prisma } from '@/lib/prisma'`).
- Shared types go in the `types/` directory.

### React / Next.js

- Use the **App Router** (not Pages Router). All routes live under `app/`.
- Prefer **server components** for data fetching. Use `'use client'` only when you need browser APIs, hooks, or interactivity.
- Data fetching in server components should use `getServerSession(authOptions)` to obtain the current user.
- Client components receive data as props from server components where possible.

### Styling

- Use **Tailwind CSS utility classes** throughout.
- Custom reusable classes are defined in `app/globals.css` via `@layer components`:
  - `.btn-primary` — primary action buttons
  - `.btn-secondary` — secondary/cancel buttons
  - `.card` — content card (white bg, shadow, border)
  - `.input-field` — form inputs
- Do not add inline styles or external CSS files. Extend `tailwind.config.js` if new design tokens are needed.

### Database / Prisma

- Import the Prisma singleton from `@/lib/prisma` (do not instantiate `new PrismaClient()` directly).
- All queries must include `where: { organizationId: session.user.organizationId }` or equivalent to enforce tenancy.
- Keep business logic out of API routes — prefer helper functions in `lib/`.

### Authentication

- Import `authOptions` from `@/lib/auth` whenever calling `getServerSession`.
- Never expose password hashes. The `password` field is excluded from all responses.
- Role checks should use the `UserRole` enum values, not raw strings.

---

## Test Accounts (Seed Data)

After running `npm run db:seed`, the following accounts are available:

| Role | Email | Password |
|---|---|---|
| Admin | admin@oregoncarehomes.com | password123 |
| Manager | sarah.johnson@oregoncarehomes.com | password123 |
| Nurse | michael.chen@oregoncarehomes.com | password123 |
| Staff | emily.davis@oregoncarehomes.com | password123 |

---

## Deployment

- **Platform:** Vercel (config in `vercel.json`)
- **Database:** Neon or Supabase (PostgreSQL)
- See `DEPLOYMENT.md` for step-by-step instructions including one-click Vercel deploy.
- Required Vercel environment variables: `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`.

---

## Known Gaps / Future Work

- **No automated tests.** No testing framework is configured. When adding tests, Jest + React Testing Library is the recommended stack for this project.
- **No GitHub Actions CI.** There is no `.github/workflows/` directory. A basic lint + build workflow would improve confidence.
- **No rate limiting** on the login route (`/api/auth/[...nextauth]`). Consider adding rate limiting for production.
- **Role-based UI gating** is not yet enforced — all authenticated users see the same dashboard regardless of role.
