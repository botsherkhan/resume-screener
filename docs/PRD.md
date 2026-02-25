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
