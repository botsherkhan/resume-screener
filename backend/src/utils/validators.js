export function validateScreenRequest(body) {
  const errors = [];

  if (!body.jd || typeof body.jd !== 'string' || body.jd.trim().length < 10) {
    errors.push('Job description is required and must be at least 10 characters');
  }

  if (!body.cvs || !Array.isArray(body.cvs) || body.cvs.length === 0) {
    errors.push('At least 1 resume is required');
  }

  if (body.cvs && body.cvs.length > 100) {
    errors.push('Maximum 100 resumes per request');
  }

  if (errors.length > 0) {
    const error = new Error(errors.join('; '));
    error.status = 400;
    throw error;
  }
}
