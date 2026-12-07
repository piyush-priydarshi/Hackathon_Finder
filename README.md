# HACKFORGE — Hackathon Finder

An open-community **Hackathon Team Finder** built with **Next.js 16 (App Router, Turbopack, Cache Components)**, **Tailwind CSS**, and **Supabase** (Auth, PostgreSQL, Storage, Row-Level Security).

**Find your people. Build your team. Win together.**

Open to college students, university students, recent graduates, and independent developers with **My College** and **Explore Everyone** discovery modes and cross-college team support.

## Tech Stack

- **Framework**: Next.js 16.5 (App Router, React 19, TypeScript)
- **Styling & Motion**: Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, Motion, Lucide React
- **Backend & Auth**: Supabase SSR (`@supabase/ssr`), PostgreSQL, Row-Level Security, Storage
- **Validation**: Zod

## Getting Started

1. **Install dependencies**

```bash
npm install
```

2. **Configure environment variables**

Copy `.env.example` to `.env.local` and set your project values:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

3. **Apply Supabase SQL migrations**

Run the SQL files in `supabase/migrations/` in order inside your Supabase SQL Editor:
1. `001_hackathon_schema.sql`
2. `002_rls_policies.sql`
3. `003_storage_buckets.sql`
4. `004_seed_catalog.sql`
5. `005_performance_indexes_and_rls.sql`

4. **Run locally**

```bash
npm run dev
```

Open `http://localhost:3000`.
