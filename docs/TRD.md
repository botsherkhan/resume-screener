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
