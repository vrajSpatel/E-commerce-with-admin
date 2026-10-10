import { headers } from "next/headers";

// Server-side only (server components). The browser never runs this file.
const API_URL = process.env.API_URL || "http://localhost:5050";

// Calls the Express API directly from the Next.js server. The browser's
// cookies are forwarded, so the API knows who is logged in.
export async function apiGet(path) {
  const cookie = (await headers()).get("cookie") ?? "";
  const res = await fetch(`${API_URL}${path}`, { headers: { cookie }, cache: "no-store" });

  if (!res.ok) {
    const error = new Error(`API request failed: ${res.status} ${path}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

// The logged-in user ({ id, name, email, role }), or null.
export async function getCurrentUser() {
  try {
    const data = await apiGet("/api/auth/me");
    return data.user;
  } catch {
    return null; // if the API is down, treat the visitor as logged out
  }
}
