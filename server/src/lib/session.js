import mongoose from "mongoose";
import User from "../models/User.js";

const COOKIE_NAME = "session";
const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

const cookieOptions = {
  httpOnly: true, // browser JavaScript can't read it, so an XSS bug can't steal it
  sameSite: "lax", // not sent with cross-site POSTs (basic CSRF protection)
  secure: process.env.NODE_ENV === "production", // HTTPS only in production
  path: "/",
};

// Logs the user in by setting a signed cookie: { userId, expiresAt }.
// "Signed" means cookie-parser adds an HMAC signature made with
// SESSION_SECRET. Anyone can read the cookie, but changing it (for example,
// to another userId) breaks the signature, and the server ignores it.
export function startSession(res, userId) {
  const session = { userId: String(userId), expiresAt: Date.now() + SESSION_MAX_AGE_MS };
  res.cookie(COOKIE_NAME, session, { ...cookieOptions, signed: true, maxAge: SESSION_MAX_AGE_MS });
}

export function endSession(res) {
  res.clearCookie(COOKIE_NAME, cookieOptions);
}

// Returns the logged-in user (a fresh copy from the database), or null.
export async function getCurrentUser(req) {
  // undefined = no cookie, false = signature didn't match (tampered)
  const session = req.signedCookies[COOKIE_NAME];
  if (!session || typeof session !== "object") return null;

  // The expiry inside the signed value can't be changed, unlike the
  // cookie's own maxAge, which the browser controls.
  if (!(session.expiresAt > Date.now())) return null;
  if (!mongoose.isValidObjectId(session.userId)) return null;

  // Loading the user every time means a deleted user or a changed role
  // takes effect on the very next request.
  return User.findById(session.userId);
}
