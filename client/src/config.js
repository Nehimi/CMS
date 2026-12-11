/**
 * Single source of truth for the backend API base URL.
 *
 * Configure it with VITE_API_BASE_URL (see client/.env for local dev and your
 * host's environment settings for production). Falls back to the local dev
 * server when the variable is not defined.
 */
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  'http://localhost:5000'
).replace(/\/+$/, '');
