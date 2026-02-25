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
