// Parse CSV from string (inline) - handles quoted fields properly
export function parseCSVResumes(csvContent) {
  const lines = csvContent.trim().split('\n');
  if (lines.length < 2) {
    throw new Error('Invalid CSV: Need header + at least 1 row');
  }

  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const candidates = [];

  // Find column indices (flexible)
  const nameIdx = headers.findIndex(h => h.includes('name'));
  const emailIdx = headers.findIndex(h => h.includes('email'));
  const skillsIdx = headers.findIndex(h => h.includes('skill'));
  const expIdx = headers.findIndex(h => h.includes('experience') || h.includes('year') || h.includes('exp'));
  const eduIdx = headers.findIndex(h => h.includes('education') || h.includes('edu'));

  // Parse rows - properly handle quoted CSV
  for (let i = 1; i < lines.length; i++) {
    const row = parseCSVLine(lines[i]);
    
    if (row.length > 0 && row[0]) {
      const candidate = {
        name: row[nameIdx] || `Candidate ${i}`,
        email: row[emailIdx] || '',
        skills: row[skillsIdx] ? parseSkills(row[skillsIdx]) : [],
        experience_years: row[expIdx] ? parseInt(row[expIdx]) : 0,
        education: row[eduIdx] || '',
        text: lines[i]
      };
      
      if (candidate.name && candidate.name.trim()) {
        candidates.push(candidate);
      }
    }
  }

  return candidates;
}

// Parse CSV line properly (handles quoted fields with commas)
function parseCSVLine(line) {
  const result = [];
  let current = '';
  let insideQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === ',' && !insideQuotes) {
      result.push(current.trim().replace(/^"|"$/g, ''));
      current = '';
    } else {
      current += char;
    }
  }
  
  result.push(current.trim().replace(/^"|"$/g, ''));
  return result;
}

// Parse skills from various formats
function parseSkills(skillsStr) {
  if (!skillsStr) return [];
  
  // Remove quotes
  skillsStr = skillsStr.replace(/^"|"$/g, '');
  
  // Handle various separators: comma, semicolon, pipe, space
  return skillsStr
    .split(/[,;|]/)
    .map(s => s.trim())
    .filter(s => s.length > 0)
    .slice(0, 15);
}

// Extract candidate info from resume text
export function extractCandidateInfo(resumeText) {
  const skillPatterns = /skill[s]?[:\s]+(.*?)(?:\n|$)/i;
  const skillMatch = resumeText.match(skillPatterns);
  const skills = skillMatch ? parseSkills(skillMatch[1]) : [];

  const expPattern = /(\d+)\s*(?:\+)?\s*years?/i;
  const expMatch = resumeText.match(expPattern);
  const experience_years = expMatch ? parseInt(expMatch[1]) : 0;

  const nameMatch = resumeText.split('\n')[0].trim();
  
  return {
    name: nameMatch || 'Unknown',
    skills,
    experience_years,
    text: resumeText.substring(0, 1000)
  };
}
