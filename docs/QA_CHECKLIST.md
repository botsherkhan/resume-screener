# QA Checklist & Testing

## Phase 5: Quality Assurance

### Unit Tests
- ✅ **Parser Tests** (`tests/parser.test.js`)
  - Valid CSV parsing with multiple candidates
  - Skills array extraction
  - Experience years parsing
  - Invalid CSV error handling
  - Empty fields handling

- ✅ **Validator Tests** (`tests/validator.test.js`)
  - Valid request acceptance
  - Missing JD rejection
  - Missing CVs rejection
  - Too many CVs (>100) rejection
  - Error message validation

### Integration Tests
- [ ] Backend + Claude API integration
  - Mock Claude response
  - Score calculation
  - Result ranking
  - Error handling for API failures

- [ ] Frontend + Backend API
  - Form submission
  - Loading state
  - Success response handling
  - Error display
  - CSV export

### Manual Test Cases

#### Test Case 1: Happy Path
1. Paste job description: "Need 5+ years Python, React, AWS experience"
2. Upload CSV with 5 candidates
3. **Expected:** Results ranked 1-5, all with scores
4. **Status:** ⏳ To Test

#### Test Case 2: Edge Case - No Matching Skills
1. Paste JD with obscure requirements
2. Upload CVs with completely different skills
3. **Expected:** Low scores, clear gaps highlighted
4. **Status:** ⏳ To Test

#### Test Case 3: Edge Case - CSV Format Issues
1. Upload CSV with missing headers
2. Upload CSV with special characters in names
3. **Expected:** Graceful handling or clear error
4. **Status:** ⏳ To Test

#### Test Case 4: Performance Test
1. Upload 100 CVs
2. Measure screening time
3. **Expected:** < 5 seconds
4. **Status:** ⏳ To Test

#### Test Case 5: UI/UX Test
1. Submit form without JD → Error displayed
2. Submit without CSV → Error displayed
3. Click result card → Expands/collapses smoothly
4. Export CSV → Valid format downloaded
5. **Status:** ⏳ To Test

### Error Handling Tests
- [ ] API error (Claude quota exceeded)
  - **Expected:** User sees "API error, try again later"
- [ ] Network error
  - **Expected:** User sees "Network error"
- [ ] Invalid CSV format
  - **Expected:** Clear error message
- [ ] Very large job description (>10K chars)
  - **Expected:** Handled gracefully or truncated

### Cross-Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Mobile (iOS Safari)
- [ ] Mobile (Android Chrome)

### Accessibility Testing
- [ ] Keyboard navigation (Tab, Enter)
- [ ] Screen reader compatibility
- [ ] Color contrast (WCAG AA)
- [ ] Form labels properly associated

### Security Testing
- [ ] Input validation (XSS prevention)
- [ ] API key not exposed in frontend
- [ ] CORS properly configured
- [ ] Rate limiting (if needed)

### Performance Testing
- [ ] CSV upload (100 CVs): < 100ms
- [ ] API response time: < 3 seconds
- [ ] Frontend rendering: 60 FPS
- [ ] Memory usage: < 100MB

### Deployment Checklist
- [ ] Environment variables configured
- [ ] `.env.example` has all required keys
- [ ] Backend starts without errors
- [ ] Frontend builds successfully
- [ ] API endpoints accessible
- [ ] CORS headers correct
- [ ] Error handling on all endpoints
- [ ] Logging configured

### Monitoring & Observability
- [ ] API response time logged
- [ ] Error rates tracked
- [ ] Claude API usage monitored
- [ ] User feedback mechanism

---

## Defect Tracking

| ID | Description | Severity | Status |
|----|-------------|----------|--------|
| 001 | Test defect tracking template | Minor | Open |

---

## Test Results Summary

| Category | Tests | Passed | Failed | Status |
|----------|-------|--------|--------|--------|
| Unit Tests | 5 | 5 | 0 | ✅ PASS |
| Integration | 0 | 0 | 0 | ⏳ Pending |
| Manual | 5 | 0 | 0 | ⏳ Pending |
| Security | 4 | 0 | 0 | ⏳ Pending |
| Performance | 4 | 0 | 0 | ⏳ Pending |

---

## Sign-Off

- **QA Lead:** [To be filled]
- **Date:** [To be filled]
- **Status:** ⏳ Ready for manual testing
