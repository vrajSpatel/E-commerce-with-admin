import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

// GET /api/health: proves the API is up and can talk to MongoDB.
// `replicaSet` shows whether MongoDB can run transactions (needed in Step 6).
router.get("/", async (req, res) => {
  const hello = await mongoose.connection.db.admin().command({ hello: 1 });

  res.json({
    status: "ok",
    database: mongoose.connection.name,
    replicaSet: hello.setName ?? null,
  });
});

export default router;
