// src/components/FilterForm.jsx
import React from 'react';
import { MODES } from '../hooks/useMode';

export default function FilterForm({ mode, query, setQuery, hoursBack, setHoursBack, tagsInput, setTagsInput, validation, onSubmit, canSubmit, isSubmitting, className }) {
  const showQuery = mode === MODES.RAG || mode === MODES.RETRIEVE;
  const showHours = mode === MODES.RAG || mode === MODES.RETRIEVE || mode === MODES.DISCOVER;
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit && canSubmit && !isSubmitting) onSubmit();
  };

  return (
    <form className={`filter-form${className ? ` ${className}` : ''}`} onSubmit={handleSubmit}>
      {showQuery && (
        <div className="field">
          <label>Query</label>
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Enter your query" />
          {validation?.errors?.query && <div className="field-error">{validation.errors.query}</div>}
        </div>
      )}
      {showHours && (
        <div className="field">
          <label>Hours back (integer)</label>
          <input type="number" value={hoursBack} onChange={(e) => setHoursBack(e.target.value)} />
          {validation?.errors?.hoursBack && <div className="field-error">{validation.errors.hoursBack}</div>}
        </div>
      )}
      <div className="field">
        <label>Tags (comma-separated)</label>
        <input type="text" value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} placeholder="e.g. AAPL,TECH" />
      </div>
      {onSubmit && (
        <div className="field">
          <button type="submit" className="send-btn" disabled={!canSubmit || isSubmitting}>
            {isSubmitting ? 'Sending…' : 'Send'}
          </button>
        </div>
      )}
    </form>
  );
}


