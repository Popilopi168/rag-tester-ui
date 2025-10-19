// src/api.js
import axios from "axios";

// FastAPI backend address
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * 对应 test_rag_search()
 * @param {string} query
 * @param {number} hours_back
 * @param {string[]} tags
 */
export const postRagSearch = (query, hours_back, tags) => {
  return apiClient.post("/search", { query, hours_back, tags });
};

/**
 * 对应 test_document_retrieval()
 * @param {string} query
 * @param {number} hours_back
 * @param {string[]} tags
 */
export const postRetrieveDocs = (query, hours_back, tags) => {
  return apiClient.post("/retrieve", { query, hours_back, tags });
};

/**
 * 对应 test_discover_tags()
 * @param {string} query
 * @param {number} hours_back
 */
export const postDiscoverTags = (query, hours_back) => {
  return apiClient.post("/discover-tags", { query, hours_back });
};

/**
 * 对应 show_example_queries()
 */
export const getExampleQueries = () => {
  return apiClient.get("/example-queries");
};
