const BASE_URL = "http://localhost:8000/api";

export async function apiRequest(endpoint, method = "GET", body = null) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : null,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    // If 'detail' exists, use it. Otherwise, stringify the whole error object (e.g. validation errors)
    throw new Error(err.detail || JSON.stringify(err) || `Request failed with status ${res.status}`);
  }

  if (res.status === 204) {
    return null;
  }

  return res.json();
}

/**
 * Helper to format error objects (e.g., from DRF serializers) into a readable string.
 * Example input: {"username": ["This field is required."]}
 * Example output: "Username: This field is required."
 */
export function formatError(err) {
  if (!err) return "Unknown error";
  if (typeof err === "string") return err;

  // If parsing a stringified error from apiRequest throwing
  if (err.message) {
    try {
      const parsed = JSON.parse(err.message);
      return formatError(parsed);
    } catch {
      return err.message;
    }
  }

  // If it's a detail string (DRF default)
  if (err.detail) return err.detail;

  // If it's an object of field errors
  if (typeof err === "object") {
    return Object.keys(err)
      .map((key) => {
        const messages = Array.isArray(err[key]) ? err[key].join(" ") : err[key];
        // Capitalize field name
        const fieldName = key.charAt(0).toUpperCase() + key.slice(1);
        return `${fieldName}: ${messages}`;
      })
      .join("\n");
  }

  return JSON.stringify(err);
}
