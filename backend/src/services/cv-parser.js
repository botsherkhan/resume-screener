export function parseCSVResumes(csvContent) {
  const lines = csvContent.trim().split('\n');
  if (lines.length < 2) {
    throw new Error('Invalid CSV: Need header + at least 1 row');
  }

  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const candidates = [];

  // Find column indices
  const nameIdx = headers.findIndex(h => h.includes('name'));
  const emailIdx = headers.findIndex(h => h.includes('email'));
  const skillsIdx = headers.findIndex(h => h.includes('skill'));
  const expIdx = headers.findIndex(h => h.includes('experience') || h.includes('years'));
  const eduIdx = headers.findIndex(h => h.includes('education'));

  // Parse rows
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i].split(',').map(v => v.trim());
    
    if (row.length > 1 && row[0]) {
      candidates.push({
        name: row[nameIdx] || `Candidate ${i}`,
        email: row[emailIdx] || '',
        skills: row[skillsIdx] ? row[skillsIdx].split(';').map(s => s.trim()) : [],
        experience_years: row[expIdx] ? parseInt(row[expIdx]) : 0,
        education: row[eduIdx] || '',
        text: lines[i] // Keep raw text too
      });
    }
  }

  return candidates;
}

export function extractCandidateInfo(resumeText) {
  // Simple extraction (Claude will handle heavy lifting in scoring)
  const lines = resumeText.split('\n').filter(l => l.trim());
  
  // Extract skills (look for common patterns)
  const skillPatterns = /skill[s]?[:\s]+(.*?)(?:\n|$)/i;
  const skillMatch = resumeText.match(skillPatterns);
  const skills = skillMatch ? skillMatch[1].split(/[,;]/).map(s => s.trim()) : [];

  // Extract years of experience
  const expPattern = /(\d+)\s*(?:\+)?\s*years?/i;
  const expMatch = resumeText.match(expPattern);
  const experience_years = expMatch ? parseInt(expMatch[1]) : 0;

  return {
    skills: skills.slice(0, 10), // Top 10 skills
    experience_years,
    text: resumeText.substring(0, 1000) // First 1000 chars
  };
}
