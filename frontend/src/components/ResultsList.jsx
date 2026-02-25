import React from 'react';
import ResultCard from './ResultCard';

export default function ResultsList({ results, duration }) {
  return (
    <div className="results-list">
      <div className="results-header">
        <h2>🎯 Screening Results</h2>
        <p className="duration">
          Screened {results.length} candidates in {duration}ms
        </p>
      </div>

      <div className="results-table">
        {results.map((result, idx) => (
          <ResultCard key={idx} result={result} />
        ))}
      </div>

      <div className="export-section">
        <button 
          className="btn-export"
          onClick={() => exportAsCSV(results)}
        >
          📥 Export as CSV
        </button>
      </div>
    </div>
  );
}

function exportAsCSV(results) {
  const headers = ['Rank', 'Name', 'Score', 'Summary', 'Strengths', 'Gaps'];
  const rows = results.map(r => [
    r.rank,
    r.name,
    r.score,
    r.summary,
    r.strengths?.join('; ') || '',
    r.gaps?.join('; ') || ''
  ]);

  const csv = [headers, ...rows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `resume-screening-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
}
