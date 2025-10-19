// src/hooks/useChatMessages.js
import { useState, useCallback } from "react";

let nextId = 1;

export function useChatMessages() {
  const [messages, setMessages] = useState([]);

  const appendMessage = useCallback((role, content) => {
    setMessages((prev) => [
      ...prev,
      { id: nextId++, role, content, timestamp: Date.now() },
    ]);
  }, []);

  const appendUserMessage = useCallback(
    (content) => appendMessage("user", content),
    [appendMessage]
  );
  const appendAssistantMessage = useCallback(
    (content) => appendMessage("assistant", content),
    [appendMessage]
  );

  const clearMessages = useCallback(() => setMessages([]), []);

  return { messages, appendUserMessage, appendAssistantMessage, clearMessages };
}
