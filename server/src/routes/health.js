import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

// GET /api/health: proves the API is up and can talk to MongoDB.
router.get("/", async (req, res) => {
  await mongoose.connection.db.admin().ping();
  res.json({ status: "ok", database: mongoose.connection.name });
});

export default router;
