# @eve/engine — Experience Layer

> **Team 2 ONLY. Do not edit this package if you are on Team 1.**

This package contains the full Next.js frontend:

| Module | Description |
|--------|-------------|
| Multi-role Dashboard | Organizer / Participant / Sponsor views |
| Profile UI | LinkedIn paste/upload → enrich → review + edit |
| Recommendation UI | Match cards with RRI score, explanation, confidence badge |
| Event Workflow | Accept match → trigger email + Calendar invite |
| Graph Visualization | React Flow — nodes = entities, edges = relationships, thickness = RRI |

## API Endpoints Consumed

See `contract.json` at the root. Engine **calls** these endpoints — it does NOT implement them:
- `POST /api/enrich-profile`
- `POST /api/recommend`
- `GET /api/relationships`
- `POST /api/relationships/feedback`

## Branch

`feature/engine-ui`
