// src/components/ChatThread.jsx
import React, { useRef } from 'react';
import { useScrollToBottom } from '../hooks/useScrollToBottom';
import MessageBubble from './MessageBubble';

export default function ChatThread({ messages }) {
  const listRef = useRef(null);
  useScrollToBottom(listRef, [messages.length]);

  return (
    <div className="chat-thread" ref={listRef}>
      {messages.map(m => (
        <MessageBubble key={m.id} role={m.role} content={m.content} />
      ))}
    </div>
  );
}


