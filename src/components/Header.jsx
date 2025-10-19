// src/components/Header.jsx
import React from 'react';

export default function Header({ title, onBack, canGoBack }) {
  return (
    <div className="header">
      {canGoBack ? (
        <button className="back-btn" onClick={onBack} aria-label="Back">←</button>
      ) : <div className="back-btn-placeholder" />}
      <div className="header-title">{title}</div>
      <div className="header-spacer" />
    </div>
  );
}


