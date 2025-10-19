// src/components/MessageBubble.jsx
import React from 'react';

export default function MessageBubble({ role, content }) {
  const isUser = role === 'user';
  return (
    <div className={`message-row ${isUser ? 'right' : 'left'}`}>
      <div className={`bubble ${isUser ? 'user' : 'assistant'}`}>
        <pre>{content}</pre>
      </div>
    </div>
  );
}


