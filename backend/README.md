# Resume Screener Backend

Express.js API for resume screening using Claude AI.

## Setup

```bash
npm install
cp .env.example .env
# Edit .env with your ANTHROPIC_API_KEY
npm run dev
```

## API

**POST `/api/screen-csv`** - Screen resumes
- Input: `{ jd, csv_content }`
- Output: Ranked results with scores

**GET `/health`** - Health check

## Services

- **claude-service.js** - Claude API integration for scoring
- **cv-parser.js** - CSV parsing and candidate extraction
- **validators.js** - Input validation

## Tests

```bash
npm run test
```
