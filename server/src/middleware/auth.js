import { getCurrentUser } from "../lib/session.js";
import { HttpError } from "../lib/errors.js";

// For routes any logged-in user may use (checkout, My Orders).
// Puts the user on req.user for the route to use.
export async function requireUser(req, res, next) {
  const user = await getCurrentUser(req);
  if (!user) throw new HttpError(401, "Please log in first");

  req.user = user;
  next();
}

// For every admin route. Hiding admin links in the UI is not security:
// anyone can send requests to the API directly, so the check lives here.
export async function requireAdmin(req, res, next) {
  const user = await getCurrentUser(req);
  if (!user) throw new HttpError(401, "Please log in first");
  if (user.role !== "ADMIN") throw new HttpError(403, "Admins only");

  req.user = user;
  next();
}
