import { Router } from "express";
import { registerSchema, loginSchema } from "../validation/auth.js";
import { registerUser, loginUser, toPublicUser } from "../lib/auth.js";
import { startSession, endSession, getCurrentUser } from "../lib/session.js";

const router = Router();

// POST /api/auth/register  { name, email, password }
router.post("/register", async (req, res) => {
  const input = registerSchema.parse(req.body); // throws a ZodError -> 400
  const user = await registerUser(input);
  startSession(res, user._id);
  res.status(201).json({ user: toPublicUser(user) });
});

// POST /api/auth/login  { email, password }
router.post("/login", async (req, res) => {
  const input = loginSchema.parse(req.body);
  const user = await loginUser(input);
  startSession(res, user._id);
  res.json({ user: toPublicUser(user) });
});

// POST /api/auth/logout
router.post("/logout", (req, res) => {
  endSession(res);
  res.status(204).end();
});

// GET /api/auth/me: who is logged in? Answers { user: null } when nobody is,
// so both frontends can call it on every page without handling a 401.
router.get("/me", async (req, res) => {
  const user = await getCurrentUser(req);
  res.json({ user: user ? toPublicUser(user) : null });
});

export default router;
