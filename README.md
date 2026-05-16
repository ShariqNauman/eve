# Eve — Ecosystem Relationship Intelligence Platform

An AI-powered ecosystem orchestration platform that transforms fragmented participant, mentor, sponsor, and programme data into a living relationship graph.

## Monorepo Structure

```
eve/
├── apps/
│   └── engine/        ← Team 2 ONLY (Next.js — Experience Layer)
├── packages/
│   └── brain/         ← Team 1 ONLY (Node.js — Intelligence Layer)
├── contract.json      ← IMMUTABLE — shared API contract
└── package.json       ← Root monorepo config
```

## Ground Rules

- **`contract.json` is immutable.** Do not edit without team consensus.
- **Team 1** works exclusively in `packages/brain/`
- **Team 2** works exclusively in `apps/engine/`
- **No cross-folder edits.** Teams communicate only via the API contract.

## Git Branch Strategy

| Team | Branch |
|------|--------|
| Brain (Intelligence) | `feature/brain-core` |
| Engine (Experience) | `feature/engine-ui` |

## Getting Started

```bash
npm install          # install all workspaces
npm run dev          # run all dev servers
```