import React, { useState } from 'react';

export default function ResultCard({ result }) {
  const [expanded, setExpanded] = useState(false);

  const getScoreColor = (score) => {
    if (score >= 8) return 'score-high';
    if (score >= 6) return 'score-medium';
    return 'score-low';
  };

  return (
    <div className={`result-card ${getScoreColor(result.score)}`}>
      <div className="card-header" onClick={() => setExpanded(!expanded)}>
        <div className="rank-and-name">
          <span className="rank">#{result.rank}</span>
          <h3>{result.name}</h3>
        </div>
        <div className="score-badge">
          <span className="score">{result.score.toFixed(1)}</span>
          <span className="max">/10</span>
        </div>
        <span className="expand-icon">{expanded ? '▼' : '▶'}</span>
      </div>

      {expanded && (
        <div className="card-details">
          <p className="summary"><strong>Summary:</strong> {result.summary}</p>

          {result.strengths && result.strengths.length > 0 && (
            <div className="strengths">
              <strong>✅ Strengths:</strong>
              <ul>
                {result.strengths.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          )}

          {result.gaps && result.gaps.length > 0 && (
            <div className="gaps">
              <strong>⚠️ Gaps/Red Flags:</strong>
              <ul>
                {result.gaps.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
