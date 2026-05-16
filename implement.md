🚀 CONTRACT-FIRST VIBECODING BLUEPRINT (UPDATED)

🧠 CORE ARCHITECTURE PRINCIPLE
You are building a 3-layer ecosystem OS:
Identity Layer → profiles + ingestion (LinkedIn + forms)
Intelligence Layer → embeddings + RRI + relationships
Experience Layer → dashboards + workflows + visualization

🧩 TECH STACK (GLOBAL)
Frontend (apps/engine)
Next.js (App Router)
TailwindCSS
Framer Motion
React Query (API state)
React Flow (graph visualization) OR Three.js (optional upgrade)

Backend (packages/brain)
Node.js (Express OR Next.js API routes in Cloud Run)
Firebase Admin SDK
Firestore (graph + entity store)
Gemini 2.5 Flash (reasoning + extraction)
Vertex AI Embeddings (or Gemini embeddings API)
Cloud Functions (event triggers optional)

Google Stack (MANDATORY RUBRIC BOOST)
Google Gemini API
Google Vertex AI
Firebase Auth + Firestore
Google Calendar API
Gmail API
Cloud Run deployment

📦 PART 1 — CONTRACT (UNCHANGED CORE IDEA)
Your contract.json stays exactly the same (good design choice).
Only clarification:
/api/enrich-profile
Now supports 3 input modes:
{
  "linkedInRawText": "string | scraped_html | pasted_profile_text",
  "manualFormInput": "object"
}



⚠️ LinkedIn “Option C” (UPDATED SAFE IMPLEMENTATION)
You are NOT doing real-time scraping.
You are doing:
🟡 “Controlled Profile Extraction”
Method:
User provides:
LinkedIn profile URL OR
copied LinkedIn “About + Experience” OR
scraped HTML via manual browser extension (optional hackathon trick)

Backup plan: User will export pdf from linkedin and upload

🧠 Tech used (IMPORTANT)
Option C Implementation:
Puppeteer (server-side scraping)
Cheerio (HTML parsing)
OR Playwright (recommended alternative)

⚠️ REALISTIC LIMITATION (important for judges)
You must frame it as:
“We support user-authorized profile extraction via structured parsing, not unauthorized scraping.”

🧠 PART 2 — Teammate 1 (Brain / Intelligence Layer)

🟦 1. Profile Enrichment Engine
Features
LinkedIn extraction (Option C)
Resume parsing
structured profile generation
Tech
Puppeteer / Playwright (controlled scrape)
Cheerio (HTML parsing)
Gemini API structured output
Zod validation schema

Flow
Input:
LinkedIn URL OR raw HTML OR pasted text
Extract:
name
roles
skills
company history
education
Normalize via Gemini:
Prompt:
“Convert this into structured JSON profile”

Output:
canonical profile entity

🟦 2. Embedding Engine
Tech
Vertex AI embeddings OR Gemini embeddings
cosine similarity
Firestore vector storage

Flow
profile → embedding vector
store in Firestore

Purpose
similarity search (candidate generation)

🟦 3. Relationship Engine (CORE SYSTEM)
Tech
Firestore relationship collection
Node.js scoring service
Gemini explanation generator

RRI Formula
RRI =
0.4 × embedding_similarity
+ 0.3 × engagement_score
+ 0.2 × profile_match
+ 0.1 × feedback_score


Output
strength score
confidence
explanation
evidence list

🟦 4. Recommendation Engine
Tech
ranking service
Firestore queries
vector search

Pipeline
embedding filter (top 20)
compute RRI
sort
return top 10

Output
ranked matches
explanation
confidence level

🟦 5. Feedback Loop System
Tech
Firestore triggers
Cloud Functions (optional)

Inputs
event attendance
rating
engagement logs

Output
updated relationship score
improved future recommendations

🟩 PART 3 — Teammate 2 (Engine / Experience Layer)

🟩 1. Multi-role Dashboard
Tech
Next.js App Router
TailwindCSS
Framer Motion

Features
Organizer view
Participant view
Sponsor view

🟩 2. Profile UI + Verification
Flow
paste LinkedIn / upload URL
call /enrich-profile
display structured profile
allow edits → resubmit

Tech
React Hook Form
React Query

🟩 3. Recommendation UI
Tech
Card-based UI system
React Query

Displays
match score
explanation
confidence badge

🟩 4. Event Workflow System
Tech
Gmail API
Google Calendar API
Firebase Auth

Flow
organizer selects participants
accept match
trigger backend event
send email
create calendar invite

🟩 5. Relationship Graph Visualization
Tech Options
Recommended:
React Flow (fast + stable)
Optional upgrade:
Three.js / R3F (if time permits)

Data source:
/api/relationships

Visual mapping:
node = entity
edge = relationship
edge thickness = RRI

🧠 PART 4 — ZERO CONFLICT ARCHITECTURE (UNCHANGED)
my-ai-project/
├── apps/
│   └── engine/        ← TEAM 2 ONLY
├── packages/
│   └── brain/         ← TEAM 1 ONLY
├── contract.json      ← IMMUTABLE


Git rules (UNCHANGED)
Brain: feature/brain-core
Engine: feature/engine-ui
no cross-folder edits



🧠 FINAL SYSTEM SUMMARY (FOR PITCH)
You are building:
“A self-learning ecosystem operating system that converts unstructured participant data into a continuously evolving relationship graph powered by AI embeddings and feedback-driven intelligence.”


