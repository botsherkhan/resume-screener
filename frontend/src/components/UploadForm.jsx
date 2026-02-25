import React, { useState } from 'react';
import axios from 'axios';

export default function UploadForm({ onScreening, onError, onLoading, isLoading }) {
  const [jd, setJd] = useState('');
  const [csvContent, setCsvContent] = useState('');
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      setCsvContent(event.target.result);
    };
    reader.readAsText(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!jd.trim()) {
      onError('Please paste a job description');
      return;
    }

    if (!csvContent.trim()) {
      onError('Please upload a CSV file with resumes');
      return;
    }

    onLoading(true);
    try {
      const response = await axios.post('/api/screen-csv', {
        jd: jd.trim(),
        csv_content: csvContent.trim()
      });

      onScreening(response.data);
    } catch (err) {
      onError(
        err.response?.data?.message || 
        err.message || 
        'Failed to screen resumes'
      );
    } finally {
      onLoading(false);
    }
  };

  return (
    <form className="upload-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <label>Job Description *</label>
        <textarea
          placeholder="Paste the full job description here (skills required, experience, etc.)"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          rows={8}
          disabled={isLoading}
        />
      </div>

      <div className="form-section">
        <label>Upload Resume CSV File *</label>
        <div className="file-input-wrapper">
          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            disabled={isLoading}
          />
          {fileName && <span className="file-name">✅ {fileName}</span>}
        </div>
        <p className="help-text">
          CSV format: name, email, skills, experience_years, education
        </p>
      </div>

      <button 
        type="submit" 
        className="btn-submit"
        disabled={isLoading || !jd.trim() || !csvContent.trim()}
      >
        {isLoading ? '⏳ Screening...' : '🚀 Screen Resumes'}
      </button>
    </form>
  );
}
