import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

export async function scoreResumes(jd, candidates) {
  // Build prompt for Claude
  const candidatesList = candidates
    .map((c, i) => `
Candidate ${i + 1}: ${c.name}
Skills: ${c.skills.join(', ') || 'N/A'}
Experience: ${c.experience_years || 'N/A'} years
Education: ${c.education || 'N/A'}
Raw Text: ${c.text.substring(0, 500)}...
    `.trim())
    .join('\n\n');

  const prompt = `You are an expert recruiter. Analyze these candidates against the job description and score each one.

JOB DESCRIPTION:
${jd}

CANDIDATES:
${candidatesList}

For EACH candidate, provide:
1. Fit Score (1-10)
2. Summary (1-2 sentences)
3. Key Strengths (2-3 bullets)
4. Gaps/Red Flags (2-3 bullets)

Format your response as JSON array:
[
  {
    "name": "Candidate Name",
    "score": 8.5,
    "summary": "...",
    "strengths": ["...", "..."],
    "gaps": ["..."]
  }
]

IMPORTANT: Return ONLY valid JSON, no other text.`;

  try {
    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

    // Extract text from response
    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    
    // Parse JSON response
    const results = JSON.parse(text);
    
    // Sort by score descending
    return results.sort((a, b) => b.score - a.score).map((r, idx) => ({
      ...r,
      rank: idx + 1
    }));
  } catch (error) {
    console.error('Claude API error:', error);
    throw new Error('Failed to score resumes: ' + error.message);
  }
}
