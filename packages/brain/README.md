# @eve/brain — Intelligence Layer

> **Team 1 ONLY. Do not edit this package if you are on Team 2.**

This package contains the full AI/intelligence backend:

| Module | Description |
|--------|-------------|
| Profile Enrichment Engine | LinkedIn extraction (URL / raw text / PDF), Gemini AI normalization |
| Embedding Engine | Vertex AI embeddings, Firestore vector storage |
| Relationship Engine | RRI scoring, Gemini explanations, Firestore graph |
| Recommendation Engine | Embedding filter → RRI sort → top-10 results |
| Feedback Loop | Score updates from post-interaction outcomes |

## API Endpoints Owned

See `contract.json` at the root. Brain owns the **server-side implementation** of:
- `POST /api/enrich-profile`
- `POST /api/recommend`
- `GET /api/relationships`
- `POST /api/relationships/feedback`

## Branch

`feature/brain-core`
