# NerveMap: Tech Resilience OS

Tech resilience platform for startups & SMEs. Inventory assets, visualize dependencies, detect risks, simulate incidents, and generate runbooks.

## Problem

Startups use dozens of SaaS tools (hosting, DNS, payment, databases) but have no IT team to track dependencies, manage access, or prepare for incidents. When something breaks, there's no playbook.

## Solution

NerveMap provides:
- **Asset Inventory** — Track all tech assets (domains, databases, SaaS, APIs, AI agents)
- **Dependency Graph** — Visualize how assets connect (React Flow with dagre layout)
- **Risk Engine** — 10 pure rules (R001-R010) detect common resilience issues
- **Incident Simulator** — 6 scenarios with auto-generated runbooks
- **Resilience Score** — Single metric (0-100) for overall tech health

## Quick Start

```bash
git clone <repo>
cd nervemap
npm install
npm run dev
```

Open http://localhost:3000 — dashboard loads with demo data for "LotusDesk SaaS" org.

## Architecture

```
Next.js 16 App Router
├── Server Components (data fetching)
├── Client Components (interactivity)
├── Server Actions (mutations)
│
├── DatabaseAdapter interface
│   └── MockAdapter (in-memory, swappable to Supabase/Postgres)
│
├── Risk Engine (10 pure functions, no side effects)
│   └── R001-R010 rules → Risk[] → Resilience Score
│
├── Incident Simulator (6 scenarios)
│   └── SimulationResult → Runbook (Markdown)
│
└── Seed Data (fixed UUIDs, self-contained)
```

## Tech Stack

- **Framework:** Next.js 16 App Router + TypeScript
- **Styling:** Tailwind CSS
- **Graph:** React Flow + dagre
- **Validation:** Zod
- **Testing:** Vitest (unit), Playwright (e2e)

## Routes

| Route | Description |
|---|---|
| `/dashboard` | Resilience score, critical risks, expiring assets |
| `/assets` | Asset inventory table |
| `/assets/new` | Create new asset form |
| `/people` | People list + access records |
| `/graph` | Interactive dependency graph |
| `/risks` | Risk board (critical/high/medium/low columns) |
| `/agents` | AI agent & secrets registry |
| `/incidents` | Incident simulator + runbook generator |
| `/demo` | Demo script & reset data |
| `/runbooks` | Generated runbooks |

## Risk Rules

| ID | Rule | Severity |
|---|---|---|
| R001 | Critical asset has no backup admin | Critical |
| R002 | Ex-member still has access | Critical |
| R003 | Admin account without MFA | Critical |
| R004 | Asset on personal email | High |
| R005 | Database not linked to backup | Critical |
| R006 | API key with no owner or expiry | High |
| R007 | AI agent with prod access, no kill switch | Critical |
| R008 | Critical vendor with no fallback plan | High |
| R009 | Asset not reviewed in 90+ days | Medium |
| R010 | One person owns too many critical assets | High |

## Demo Script

1. **Dashboard** — Show resilience score, count critical risks
2. **Graph** — Point out dependency chains, red nodes = risks
3. **Fix Risk** — Enable MFA for an admin → score increases
4. **Incident Simulator** — Select "Founder MFA lost" → generate runbook
5. **Export** — Copy runbook as Markdown

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── actions.ts    # Server actions (createAsset, resetDemo)
│   ├── dashboard/    # Dashboard page
│   ├── assets/       # Asset CRUD
│   ├── people/       # People & access
│   ├── graph/        # Dependency graph
│   ├── risks/        # Risk board
│   ├── agents/       # AI agent registry
│   ├── incidents/    # Incident simulator
│   ├── demo/         # Demo management
│   └── runbooks/     # Runbook viewer
├── components/       # React components
│   ├── ui/           # Button, Card, Table, Input, Select, Badge
│   ├── layout/       # AppShell, Sidebar, Header
│   └── [feature]/    # Feature-specific components
├── lib/
│   ├── types.ts      # TypeScript interfaces
│   ├── schemas.ts    # Zod validation schemas
│   ├── db/           # DatabaseAdapter + MockAdapter
│   ├── data/         # demo-store (server-only singleton)
│   ├── seed/         # Seed data with fixed UUIDs
│   ├── risk-engine/  # 10 rules + scorer
│   ├── incidents/    # Incident simulator
│   ├── runbooks/     # Runbook generator
│   └── utils.ts      # Utility functions
└── hooks/            # Custom React hooks
```

## License

MIT
