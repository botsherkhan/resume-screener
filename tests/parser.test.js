import assert from 'assert';
import { parseCSVResumes, extractCandidateInfo } from '../backend/src/services/cv-parser.js';

console.log('🧪 Testing CV Parser...');

// Test 1: Valid CSV parsing
const validCSV = `name,email,skills,experience_years,education
John Doe,john@example.com,"Python,React,AWS",5,B.Tech CS
Jane Smith,jane@example.com,"Java,Spring,GCP",7,M.Tech`;

const result1 = parseCSVResumes(validCSV);
assert.strictEqual(result1.length, 2, 'Should parse 2 candidates');
assert.strictEqual(result1[0].name, 'John Doe', 'Should extract name');
assert.deepStrictEqual(result1[0].skills, ['Python', 'React', 'AWS'], 'Should parse skills array');
assert.strictEqual(result1[0].experience_years, 5, 'Should parse experience years');
console.log('✅ Test 1: Valid CSV parsing - PASSED');

// Test 2: Extract candidate info
const resumeText = `John Doe
Skills: Python, JavaScript, AWS
Experience: 5+ years in software development`;

const result2 = extractCandidateInfo(resumeText);
assert.ok(result2.skills.includes('Python'), 'Should extract Python skill');
assert.strictEqual(result2.experience_years, 5, 'Should extract 5 years experience');
console.log('✅ Test 2: Extract candidate info - PASSED');

// Test 3: Invalid CSV (less than 2 lines)
try {
  parseCSVResumes('name,email,skills');
  assert.fail('Should throw error for invalid CSV');
} catch (err) {
  assert.ok(err.message.includes('Invalid CSV'), 'Should throw proper error');
  console.log('✅ Test 3: Invalid CSV error handling - PASSED');
}

// Test 4: Empty skills handling
const csvWithEmptySkills = `name,email,skills,experience_years,education
John,john@ex.com,,3,BS`;

const result4 = parseCSVResumes(csvWithEmptySkills);
assert.deepStrictEqual(result4[0].skills, [], 'Should handle empty skills');
console.log('✅ Test 4: Empty skills handling - PASSED');

console.log('\n✅ All parser tests PASSED!\n');
