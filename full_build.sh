#!/bin/bash

echo "=== Resume Screening Optimizer - Full Build Started ==="
echo "Working directory: /tmp/resume-screener"
echo ""

# Phase 1: PRD
echo "📋 Phase 1: Creating PRD..."
mkdir -p docs

cat > docs/PRD.md << 'PRD'
# Product Requirements Document: Resume Screening Optimizer

## Executive Summary
An AI-powered resume screening tool that helps startup founders and HR managers screen CVs in minutes instead of hours. Target: Screen 100 CVs in 10 minutes vs 2-3 hours manually.

## Target Users
- **Primary:** Startup founders (seed to Series A) in Gurgaon/Bangalore
- **Secondary:** HR managers at 20-100 person companies
- **Pain Point:** Manual CV screening = 2-3 hours/day for 50-100 CVs

## Key Features (MVP)
1. **CV Upload:** Support CSV format (structured CV data) or PDF (raw resumes)
2. **Job Description Input:** Paste or paste job requirements
3. **Auto-Scoring:** Claude API analyzes each CV vs JD
4. **Ranking:** Display candidates ranked by fit score
5. **Summaries:** AI-generated reason why they're good/bad fit
6. **Red Flags:** Flag missing skills, experience gaps, misalignments

## User Stories
1. **As a founder**, I want to upload 50 CVs and a job description, so I can get ranked candidates in 5 minutes instead of spending 2 hours screening manually
2. **As an HR manager**, I want to see why a candidate is ranked low, so I don't reject good candidates by mistake
3. **As a recruiter**, I want to export ranked results as CSV, so I can share with my hiring team

## Success Criteria
- ✅ Score 100 CVs in <2 minutes
- ✅ Achieve 85%+ accuracy (validated against human screening)
- ✅ Users save 10 hours/week on screening
- ✅ Adoption: 20+ paid users in 60 days

## Revenue Model
- **Pricing:** $7/mo (₹600/mo) for unlimited screening
- **Target:** 50-100 users = $500-800/mo in Year 1
- **Expansion:** Add team features, integrations (ATS, LinkedIn, etc.)

## Out of Scope (V2)
- Video interview scheduling
- Multi-language support
- ATS integrations
- Custom scoring rubrics
PRD

echo "✅ PRD created: docs/PRD.md"

# Phase 2: TRD
echo ""
echo "🔧 Phase 2: Creating TRD..."

cat > docs/TRD.md << 'TRD'
# Technical Requirements Document: Resume Screening Optimizer

## Tech Stack
- **Backend:** Node.js + Express.js
- **Frontend:** React 18 + Vite
- **AI Engine:** Anthropic Claude API (claude-3-5-sonnet)
- **Database:** None (stateless MVP) - results in session
- **File Processing:** CSV parser, optional PDF support
- **Authentication:** None (MVP - single user)

## API Endpoints (Backend)
- `POST /api/screen` - Submit CVs + JD for screening
  - Input: { jd: string, cvs: [{name, content}, ...] }
  - Output: { results: [{name, score, summary, redFlags}, ...], duration_ms }

## Data Schema (In-Memory)

### Resume Object
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "experience_years": 5,
  "skills": ["Python", "React", "AWS"],
  "education": "B.Tech CS",
  "text": "raw resume text"
}
```

### Screening Result
```json
{
  "candidate_name": "John Doe",
  "fit_score": 8.5,
  "rank": 1,
  "summary": "Strong match - 5 years relevant experience, all key skills present",
  "red_flags": [],
  "strengths": ["Python expertise", "AWS hands-on"],
  "gaps": ["No React experience (required)"]
}
```

## Environment Variables
- `ANTHROPIC_API_KEY` - Claude API key
- `NODE_ENV` - development/production
- `PORT` - Backend port (default 5000)

## Dependencies
### Backend
- express
- cors
- dotenv
- @anthropic-ai/sdk
- csv-parser
- body-parser

### Frontend
- react
- react-dom
- vite
- axios
- tailwindcss (for styling)

## Database (MVP)
- None required - stateless
- Screening results stored in-memory during session
- Optional: localStorage on frontend for recent results

## Setup Instructions
1. `npm install` (root)
2. Copy `.env.example` to `.env`
3. Add `ANTHROPIC_API_KEY`
4. `npm run dev` (backend + frontend)
TRD

echo "✅ TRD created: docs/TRD.md"

# Phase 3: Architecture
echo ""
echo "🏗️ Phase 3: Creating Architecture..."

cat > docs/ARCHITECTURE.md << 'ARCH'
# Architecture Document

## Folder Structure
```
resume-screener/
├── backend/
│   ├── src/
│   │   ├── index.js (Express setup)
│   │   ├── routes/
│   │   │   └── screen.js (POST /api/screen)
│   │   ├── services/
│   │   │   ├── claude-service.js (Claude API calls)
│   │   │   ├── cv-parser.js (CV extraction)
│   │   │   └── scorer.js (Scoring logic)
│   │   ├── utils/
│   │   │   └── validators.js (Input validation)
│   │   └── middleware/
│   │       └── errorHandler.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── App.jsx (Main component)
│   │   ├── components/
│   │   │   ├── UploadForm.jsx
│   │   │   ├── ResultsList.jsx
│   │   │   └── ResultCard.jsx
│   │   ├── services/
│   │   │   └── api.js (API calls)
│   │   ├── styles/
│   │   │   └── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── docs/
│   ├── PRD.md
│   ├── TRD.md
│   ├── ARCHITECTURE.md
│   └── QA_CHECKLIST.md
├── tests/
│   ├── api.test.js
│   ├── scorer.test.js
│   └── parser.test.js
└── README.md
```

## Data Flow
```
User → Frontend (React)
  ├─ Paste Job Description
  ├─ Upload CVs (CSV)
  └─ Click "Screen"
       ↓
  Backend (Express)
  ├─ Parse CVs from CSV
  ├─ Extract candidate info (name, skills, experience)
  ├─ Validate input
  └─ Call Claude Service
       ↓
  Claude Service
  ├─ Build screening prompt (JD + CVs)
  ├─ Call Claude API
  ├─ Parse response (scores, summaries, flags)
  └─ Return results
       ↓
  Backend sends → Frontend
       ↓
  Frontend displays ranked list
  (user can view details, export)
```

## Component Breakdown (Frontend)
- **App.jsx:** Main container, state management
- **UploadForm.jsx:** JD textarea + CSV uploader
- **ResultsList.jsx:** Rendered results in ranked order
- **ResultCard.jsx:** Individual candidate card (score, summary, flags)

## API Design
**Endpoint:** `POST /api/screen`

**Request:**
```json
{
  "jd": "5+ years Python, AWS, React experience...",
  "cvs": [
    {
      "name": "john_doe.csv",
      "content": "name,email,skills,experience\nJohn Doe,john@ex..."
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "duration_ms": 1200,
  "results": [
    {
      "rank": 1,
      "name": "John Doe",
      "score": 8.5,
      "summary": "Strong match...",
      "strengths": [...],
      "gaps": [...]
    }
  ]
}
```

## Error Handling
- 400: Invalid input (missing JD or CVs)
- 413: File too large
- 429: Rate limited (Claude API)
- 500: Server error
ARCH

echo "✅ Architecture created: docs/ARCHITECTURE.md"

echo ""
echo "=== Phase 1-3 Documentation Complete ==="
echo "Moving to Phase 4: Code Development..."
