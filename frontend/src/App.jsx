import React, { useState } from 'react';
import UploadForm from './components/UploadForm';
import ResultsList from './components/ResultsList';
import './App.css';

export default function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [duration, setDuration] = useState(null);

  const handleScreening = (data) => {
    setResults(data.results);
    setDuration(data.duration_ms);
    setError(null);
  };

  const handleError = (err) => {
    setError(err);
    setResults(null);
  };

  const handleLoading = (isLoading) => {
    setLoading(isLoading);
  };

  const handleReset = () => {
    setResults(null);
    setError(null);
    setDuration(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📋 Resume Screening Optimizer</h1>
        <p>Screen 100+ CVs in minutes instead of hours</p>
      </header>

      <main className="app-main">
        <div className="container">
          {!results ? (
            <UploadForm 
              onScreening={handleScreening}
              onError={handleError}
              onLoading={handleLoading}
              isLoading={loading}
            />
          ) : (
            <div className="results-container">
              <button className="btn-reset" onClick={handleReset}>
                ← Screen Another Batch
              </button>
              <ResultsList 
                results={results} 
                duration={duration}
              />
            </div>
          )}

          {error && (
            <div className="error-message">
              <p>❌ {error}</p>
              <button onClick={() => setError(null)}>Dismiss</button>
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>🚀 Built with Claude API | Powered by Anthropic</p>
      </footer>
    </div>
  );
}
