// src/hooks/useFilters.js
import { useMemo, useState, useCallback } from "react";
import { MODES } from "./useMode";

export function useFilters() {
  const [query, setQuery] = useState("");
  const [hoursBack, setHoursBack] = useState(24);
  const [tagsInput, setTagsInput] = useState("");

  const tagsArray = useMemo(() => {
    if (!tagsInput || !tagsInput.trim()) return [];
    return tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }, [tagsInput]);

  const isPositiveInteger = useCallback((value) => {
    const n = Number(value);
    return Number.isInteger(n) && n >= 1;
  }, []);

  const getValidation = useCallback(
    (mode) => {
      const errors = {};

      if ((mode === MODES.RAG || mode === MODES.RETRIEVE) && !query.trim()) {
        errors.query = "Query is required";
      }
      if (
        mode === MODES.RAG ||
        mode === MODES.RETRIEVE ||
        mode === MODES.DISCOVER
      ) {
        if (!isPositiveInteger(hoursBack)) {
          errors.hoursBack = "Hours back must be a positive integer";
        }
      }

      return {
        errors,
        isValid: Object.keys(errors).length === 0,
      };
    },
    [query, hoursBack, isPositiveInteger]
  );

  return {
    query,
    setQuery,
    hoursBack,
    setHoursBack,
    tagsInput,
    setTagsInput,
    tagsArray,
    getValidation,
  };
}
