# CosplayCast

Upload a selfie, get cosplay character matches, generate costume shopping lists, and preview a character-inspired look with a resilience demo for multi-LLM fallback.

This repo is a hackathon-ready MVP scaffold for the DevNetwork AI + ML Hackathon 2026 Perfect Corp and TrueFoundry challenges. It runs locally with mock integrations by default, then can be pointed at real provider credentials through environment variables.

## Quick Start

```bash
corepack enable
pnpm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
pnpm dev
```

- Web: http://localhost:5173
- API: http://localhost:3001
- Demo mode: http://localhost:5173?demo=true

## What Is Implemented

- React upload/results flow with character cards, costume lists, AR preview fallback, and chaos panel.
- Express API with sessions, upload handling, structured errors, mock Perfect Corp face analysis, mock TrueFoundry provider fallback, and preview endpoints.
- Shared Zod schemas for face profiles, character matches, costumes, sessions, and failover events.
- Prompt package with versioned prompt builders.
- Docs for local development and provider integration.

## Real Integrations

The API currently uses a provider interface with mock defaults. Set `PERFECT_CORP_MODE=live` or `TRUEFOUNDRY_MODE=live` only after implementing the concrete API calls in `apps/api/src/services/perfectcorp` and `apps/api/src/services/truefoundry`.
