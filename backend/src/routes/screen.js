import express from 'express';
import { scoreResumes } from '../services/claude-service.js';
import { parseCSVResumes, extractCandidateInfo } from '../services/cv-parser.js';
import { validateScreenRequest } from '../utils/validators.js';

const router = express.Router();

router.post('/screen', async (req, res, next) => {
  try {
    const startTime = Date.now();

    // Validate input
    validateScreenRequest(req.body);

    const { jd, cvs } = req.body;

    // Parse CVs
    const candidates = [];
    for (const cv of cvs) {
      try {
        if (cv.format === 'csv') {
          const parsed = parseCSVResumes(cv.content);
          candidates.push(...parsed);
        } else {
          // Treat as raw resume text
          candidates.push({
            name: cv.name || `Candidate ${candidates.length + 1}`,
            email: cv.email || '',
            ...extractCandidateInfo(cv.content),
            text: cv.content
          });
        }
      } catch (err) {
        console.warn(`Failed to parse ${cv.name}:`, err.message);
      }
    }

    if (candidates.length === 0) {
      const error = new Error('No valid resumes found in uploaded files');
      error.status = 400;
      throw error;
    }

    // Score with Claude
    const results = await scoreResumes(jd, candidates);

    const duration_ms = Date.now() - startTime;

    res.json({
      success: true,
      duration_ms,
      candidates_processed: candidates.length,
      results
    });
  } catch (error) {
    next(error);
  }
});

router.post('/screen-csv', async (req, res, next) => {
  try {
    const startTime = Date.now();

    // Validate
    if (!req.body.jd || !req.body.csv_content) {
      const error = new Error('jd and csv_content are required');
      error.status = 400;
      throw error;
    }

    // Parse CSV
    const candidates = parseCSVResumes(req.body.csv_content);
    if (candidates.length === 0) {
      const error = new Error('No valid candidates in CSV');
      error.status = 400;
      throw error;
    }

    // Score
    const results = await scoreResumes(req.body.jd, candidates);
    const duration_ms = Date.now() - startTime;

    res.json({
      success: true,
      duration_ms,
      candidates_processed: candidates.length,
      results
    });
  } catch (error) {
    next(error);
  }
});

export default router;
