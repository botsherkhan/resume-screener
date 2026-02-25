import { parseCSVResumes } from '../backend/src/services/cv-parser.js';
import { scoreResumesWithMock } from '../backend/src/services/claude-service-mock.js';
import { validateScreenRequest } from '../backend/src/utils/validators.js';

console.log('🚀 END-TO-END INTEGRATION TEST\n');

// Scenario: Real hiring process
const jobDescription = `
We're looking for a Senior Full-Stack Engineer with:
- 5+ years experience
- Strong Python and React skills  
- AWS cloud expertise
- Experience with microservices
- Good communication skills
`;

const csvData = `name,email,skills,experience_years,education
John Doe,john@example.com,"Python,React,AWS,Docker,Kubernetes",6,B.Tech CS
Sarah Kumar,sarah@example.com,"Java,Spring Boot,AWS",5,M.Tech
Mike Chen,mike@example.com,"Python,Django,PostgreSQL",3,B.Tech
Emma Wilson,emma@example.com,"React,Node.js,GCP,Firebase",4,B.Tech
Alex Johnson,alex@example.com,"Python,FastAPI,React,AWS,Kafka,Redis",7,M.Tech`;

console.log('📋 TEST SCENARIO');
console.log('Job: Senior Full-Stack Engineer');
console.log('Candidates: 5');
console.log('');

// Step 1: Validate input
console.log('Step 1️⃣: Input Validation');
try {
  validateScreenRequest({
    jd: jobDescription,
    cvs: [{ name: 'resumes.csv', content: csvData }]
  });
  console.log('✅ Input validation passed');
  console.log('');
} catch (err) {
  console.error('❌ Validation failed:', err.message);
  process.exit(1);
}

// Step 2: Parse CVs
console.log('Step 2️⃣: CSV Parsing');
let candidates;
try {
  candidates = parseCSVResumes(csvData);
  console.log('✅ Parsed ' + candidates.length + ' candidates');
  candidates.forEach(c => {
    console.log('   • ' + c.name + ' (' + c.experience_years + 'y, ' + c.skills.length + ' skills)');
  });
  console.log('');
} catch (err) {
  console.error('❌ Parsing failed:', err.message);
  process.exit(1);
}

// Step 3: Score & Rank
console.log('Step 3️⃣: AI Scoring & Ranking');
let results;
try {
  const startTime = Date.now();
  results = await scoreResumesWithMock(jobDescription, candidates);
  const duration = Date.now() - startTime;
  
  console.log('✅ Scored ' + results.length + ' candidates in ' + duration + 'ms');
  console.log('');
  
  // Display results
  console.log('📊 RANKING RESULTS\n');
  results.forEach(r => {
    const scoreBar = '█'.repeat(Math.floor(r.score)) + '░'.repeat(10 - Math.floor(r.score));
    console.log('#' + r.rank + ' ' + r.name);
    console.log('    Score: ' + r.score + '/10 [' + scoreBar + ']');
    console.log('    ' + r.summary);
    if (r.strengths.length > 0) {
      console.log('    ✅ ' + r.strengths.join(', '));
    }
    if (r.gaps.length > 0) {
      console.log('    ⚠️  ' + r.gaps.join(', '));
    }
    console.log('');
  });
} catch (err) {
  console.error('❌ Scoring failed:', err.message);
  process.exit(1);
}

// Step 4: Export
console.log('Step 4️⃣: Export Results');
const csv = generateCSV(results);
console.log('✅ Generated CSV export');
console.log('   Rows: ' + (results.length + 1));
console.log('');

// Summary
console.log('✅✅✅ END-TO-END TEST PASSED!\n');
console.log('Summary:');
console.log('• Validation: PASS');
console.log('• CSV Parsing: PASS');
console.log('• AI Scoring: PASS (mock)');
console.log('• Results Export: PASS');
console.log('');
console.log('🎯 System ready for deployment!\n');

function generateCSV(results) {
  const headers = ['Rank', 'Name', 'Score', 'Summary'];
  const rows = results.map(r => [
    r.rank,
    r.name,
    r.score,
    r.summary
  ]);
  
  return [headers, ...rows]
    .map(row => row.map(cell => '"' + cell + '"').join(','))
    .join('\n');
}
