// Mock Claude Service for testing (when API key not available)
export async function scoreResumesWithMock(jd, candidates) {
  // Simulate API delay
  await new Promise(r => setTimeout(r, 500));

  return candidates.map((candidate, idx) => {
    // Calculate score based on matching skills
    const jdWords = jd.toLowerCase().split(/\s+/);
    const candidateSkills = candidate.skills.map(s => s.toLowerCase());
    
    const matches = candidateSkills.filter(skill => 
      jdWords.some(word => word.includes(skill) || skill.includes(word))
    ).length;
    
    const score = Math.min(10, 3 + (matches * 1.5) + (candidate.experience_years * 0.3));
    
    return {
      rank: idx + 1,
      name: candidate.name,
      score: parseFloat(score.toFixed(1)),
      summary: matches > 2 
        ? `Strong match - ${matches} key skills align with requirements`
        : matches > 0
        ? `Partial match - ${matches} skill(s) relevant, some gaps`
        : `Limited match - Skills don't closely align with requirements`,
      strengths: candidateSkills.slice(0, 3).map(s => `${s} expertise`),
      gaps: matches < 3 ? [`Missing key skills`, `Experience level mismatch`] : []
    };
  }).sort((a, b) => b.score - a.score).map((r, i) => ({...r, rank: i + 1}));
}
