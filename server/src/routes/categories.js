import { Router } from "express";
import { listCategories } from "../lib/products.js";

const router = Router();

// GET /api/categories
router.get("/", async (req, res) => {
  res.json({ categories: await listCategories() });
});

export default router;
