// src/hooks/useScrollToBottom.js
import { useEffect } from "react";

export function useScrollToBottom(ref, deps = []) {
  useEffect(() => {
    const el = ref?.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}
