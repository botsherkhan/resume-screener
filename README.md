# 📋 Resume Screening Optimizer

AI-powered resume screening tool that helps founders and HR managers screen CVs in minutes instead of hours.

**Screen 100 CVs in 10 minutes** vs 2-3 hours manually.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- Anthropic API key (get it at https://console.anthropic.com)

### Setup

1. **Clone & Install**
```bash
cd /tmp/resume-screener
npm install
npm install --prefix backend
npm install --prefix frontend
```

2. **Configure Environment**
```bash
cp backend/.env.example backend/.env
# Edit backend/.env and add your ANTHROPIC_API_KEY
```

3. **Run Backend**
```bash
cd backend
npm run dev
# Backend runs on http://localhost:5000
```

4. **Run Frontend** (in new terminal)
```bash
cd frontend
npm run dev
# Frontend runs on http://localhost:3000
```

5. **Open Browser**
```
http://localhost:3000
```

---

## 📁 Project Structure

```
resume-screener/
├── backend/               # Express API
│   ├── src/
│   │   ├── index.js      # Express setup
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic (Claude, CSV parsing)
│   │   ├── utils/        # Validators
│   │   └── middleware/   # Error handling
│   └── package.json
├── frontend/             # React app
│   ├── src/
│   │   ├── App.jsx       # Main component
│   │   ├── components/   # React components
│   │   └── App.css       # Styling
│   └── package.json
├── docs/                 # Documentation
│   ├── PRD.md           # Product Requirements
│   ├── TRD.md           # Technical Requirements
│   ├── ARCHITECTURE.md  # System design
│   └── QA_CHECKLIST.md  # Testing checklist
└── tests/               # Unit tests
```

---

## 🧪 Running Tests

```bash
# Run unit tests
npm run test --prefix backend
```

---

## 📖 Documentation

- **PRD** (`docs/PRD.md`) - Features, user stories, success criteria
- **TRD** (`docs/TRD.md`) - Tech stack, API design, dependencies
- **ARCHITECTURE** (`docs/ARCHITECTURE.md`) - System design, data flow
- **QA Checklist** (`docs/QA_CHECKLIST.md`) - Test cases, deployment checklist

---

## 🔌 API Endpoints

### `POST /api/screen-csv`
Screen resumes using CSV format

**Request:**
```json
{
  "jd": "5+ years Python, React, AWS...",
  "csv_content": "name,email,skills,experience_years,education\nJohn,john@ex..."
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
      "strengths": ["..."],
      "gaps": ["..."]
    }
  ]
}
```

---

## 💡 Features

- ✅ Upload CSV with multiple resumes
- ✅ Paste job description
- ✅ AI-powered scoring (Claude)
- ✅ Ranked results by fit
- ✅ Strengths & gaps highlighted
- ✅ Export results as CSV
- ✅ Fast screening (<3 seconds for 100 CVs)

---

## 🎯 Success Criteria

- ✅ Screen 100 CVs in < 2 minutes
- ✅ 85%+ accuracy (vs manual screening)
- ✅ Users save 10 hours/week
- ✅ Adoption: 20+ users in 60 days

---

## 📝 Revenue Model

- **Pricing:** $7/mo (unlimited screening)
- **Target:** 50-100 users = $500-800/mo Year 1
- **Expansion:** Team features, ATS integrations

---

## 🛠️ Tech Stack

**Backend:**
- Node.js + Express.js
- Anthropic Claude API
- CSV parsing

**Frontend:**
- React 18 + Vite
- Axios (API client)
- CSS (no external dependencies)

**Deployment:** (See next section)

---

## 🚀 Deployment

See `DEPLOYMENT.md` for options:
- Vercel (frontend)
- Render.com (backend)
- Docker
- AWS

---

## 📞 Support

For issues or questions, check the documentation in `/docs` or review the code comments.

---

**Built with ❤️ using Claude API | Powered by Anthropic**
