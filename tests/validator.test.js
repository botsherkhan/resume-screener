import assert from 'assert';
import { validateScreenRequest } from '../backend/src/utils/validators.js';

console.log('🧪 Testing Validators...');

// Test 1: Valid request
const validRequest = {
  jd: 'Need 5+ years Python experience with AWS',
  cvs: [{ name: 'test.csv', content: 'name,skills\nJohn,Python' }]
};

try {
  validateScreenRequest(validRequest);
  console.log('✅ Test 1: Valid request - PASSED');
} catch (err) {
  assert.fail('Should not throw error for valid request');
}

// Test 2: Missing JD
try {
  validateScreenRequest({ cvs: [{ name: 'test', content: 'test' }] });
  assert.fail('Should throw error for missing JD');
} catch (err) {
  assert.ok(err.message.includes('Job description'), 'Should mention JD');
  console.log('✅ Test 2: Missing JD error - PASSED');
}

// Test 3: Missing CVs
try {
  validateScreenRequest({ jd: 'Need Python', cvs: [] });
  assert.fail('Should throw error for empty CVs');
} catch (err) {
  assert.ok(err.message.includes('least 1 resume'), 'Should mention CV requirement');
  console.log('✅ Test 3: Missing CVs error - PASSED');
}

// Test 4: Too many CVs
try {
  const request = {
    jd: 'Need Python',
    cvs: new Array(101).fill({ name: 'test', content: 'test' })
  };
  validateScreenRequest(request);
  assert.fail('Should throw error for too many CVs');
} catch (err) {
  assert.ok(err.message.includes('Maximum 100'), 'Should mention max limit');
  console.log('✅ Test 4: Too many CVs error - PASSED');
}

console.log('\n✅ All validator tests PASSED!\n');
