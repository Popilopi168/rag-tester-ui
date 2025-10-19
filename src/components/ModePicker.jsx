// src/components/ModePicker.jsx
import React from 'react';
import { MODES } from '../hooks/useMode';

export default function ModePicker({ onSelect }) {
  return (
    <div className="mode-picker">
      <button onClick={() => onSelect(MODES.RAG)}>1. RAG Search</button>
      <button onClick={() => onSelect(MODES.RETRIEVE)}>2. Document Retrieval</button>
      <button onClick={() => onSelect(MODES.EXAMPLES)}>3. Example Queries</button>
      <button onClick={() => onSelect(MODES.DISCOVER)}>4. Discover Tags</button>
      <button onClick={() => onSelect('EXIT')}>5. Exit Conversation</button>
    </div>
  );
}


