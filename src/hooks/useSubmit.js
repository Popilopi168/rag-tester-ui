// src/hooks/useSubmit.js
import { useCallback, useState } from "react";
import { MODES } from "./useMode";
import { postRagSearch, postRetrieveDocs, postDiscoverTags } from "../api";

export function useSubmit() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const submit = useCallback(async (mode, { query, hoursBack, tagsArray }) => {
    setIsSubmitting(true);
    setError(null);
    try {
      if (mode === MODES.RAG) {
        const res = await postRagSearch(
          query,
          Number(hoursBack),
          tagsArray.length ? tagsArray : null
        );
        const data = res?.data;
        const content =
          data && (data.answer || data.response || data.result)
            ? data.answer || data.response || data.result
            : JSON.stringify(data, null, 2);
        return content;
      }
      if (mode === MODES.RETRIEVE) {
        const res = await postRetrieveDocs(
          query,
          Number(hoursBack),
          tagsArray.length ? tagsArray : null
        );
        const docs = res?.data?.documents;
        if (Array.isArray(docs) && docs.length) {
          const summary = docs
            .map(
              (d, i) =>
                `#${i + 1} ${d.title || "Untitled"} (tags: ${(
                  d.tags || []
                ).join(", ")})`
            )
            .join("\n");
          return `Retrieved ${docs.length} documents:\n${summary}`;
        }
        return JSON.stringify(res?.data ?? {}, null, 2);
      }
      if (mode === MODES.DISCOVER) {
        const res = await postDiscoverTags(query || "", Number(hoursBack));
        const discovered = res?.data?.discovered_tags;
        if (discovered && typeof discovered === "object") {
          const lines = Object.entries(discovered)
            .map(([k, v]) => `${k}: ${v}`)
            .join("\n");
          return lines || "No tags discovered.";
        }
        return JSON.stringify(res?.data ?? {}, null, 2);
      }
      return "";
    } catch (e) {
      setError(e?.message || "Request failed");
      throw e;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  return { submit, isSubmitting, error };
}
