# Getting Started

## Prerequisites

- Node.js 20
- Corepack enabled for pnpm

```bash
corepack enable
pnpm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
pnpm dev
```

Open http://localhost:5173. Use http://localhost:5173?demo=true to show the TrueFoundry chaos panel.

## Local Integration Mode

Both sponsor integrations default to mock mode:

- `PERFECT_CORP_MODE=mock`
- `TRUEFOUNDRY_MODE=mock`

This keeps local development deterministic and lets the demo run without burning credits. Live integrations should be added behind the existing service modules.
