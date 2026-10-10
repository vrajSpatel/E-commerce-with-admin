// For client components (code running in the browser). Requests go to
// /api/... on this site, and the Next.js rewrite forwards them to Express.
// Throws an Error with the API's message, plus per-field messages in
// error.fields, when the request fails.
export async function apiRequest(path, { method = "GET", body } = {}) {
  const res = await fetch(path, {
    method,
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = res.status === 204 ? null : await res.json().catch(() => null);

  if (!res.ok) {
    const error = new Error(data?.error || "Something went wrong. Please try again.");
    error.status = res.status;
    error.fields = data?.fields || {};
    throw error;
  }
  return data;
}
