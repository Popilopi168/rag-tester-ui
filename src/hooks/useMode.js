// src/hooks/useMode.js
import { useState, useCallback } from "react";

export const MODES = {
  NONE: "NONE",
  RAG: "RAG",
  RETRIEVE: "RETRIEVE",
  EXAMPLES: "EXAMPLES",
  DISCOVER: "DISCOVER",
};

export function useMode() {
  const [mode, setMode] = useState(MODES.NONE);

  const resetMode = useCallback(() => {
    setMode(MODES.NONE);
  }, []);

  return { mode, setMode, resetMode };
}
