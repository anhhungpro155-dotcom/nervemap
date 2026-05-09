# NerveMap: Tech Resilience OS

## Tech Stack
- Next.js 16 App Router + TypeScript + Tailwind CSS
- Mock DB adapter (swap to Supabase later)
- React Flow for graph visualization
- Zod for validation
- Vitest for unit tests, Playwright for e2e

## Rules
- Server Components default; 'use client' only when needed (interactivity, hooks)
- All data access through DatabaseAdapter interface
- Risk engine = pure functions (no side effects, no hard-coded org IDs)
- Seed data = self-contained module with fixed UUIDs
- Zod schemas for all form validation
- Vietnamese UI text
- Severity colors: critical=red, high=orange, medium=yellow, low=blue

## Data Access Pattern
- **Server Components:** Use `getDemoDb()` + `getDemoOrgId()` from `@/lib/data/demo-store`
- **Server Actions:** Use `getDemoDb()` + `getDemoOrgId()` from `@/lib/data/demo-store`
- **Client Components:** Receive data via props from Server Components; never import db directly
- demo-store is a server-only singleton that seeds once per process

## Project Structure
- `src/lib/types.ts` — TypeScript interfaces + enums
- `src/lib/schemas.ts` — Zod validation schemas
- `src/lib/db/` — DatabaseAdapter interface + mock implementation
- `src/lib/data/demo-store.ts` — Server-only singleton (seed-once)
- `src/lib/seed/` — Seed data for demo org "LotusDesk SaaS"
- `src/lib/risk-engine/` — 10 risk rules (R001-R010), pure functions
- `src/lib/incidents/` — Incident simulator
- `src/lib/runbooks/` — Runbook generator (Markdown)
- `src/components/` — React components (layout, ui, pages)
- `src/app/actions.ts` — Server actions (createAsset, resetDemo)
- `tests/e2e/` — Playwright smoke tests
