import { Router } from "express";
import { productInputSchema } from "../../validation/products.js";
import { objectIdSchema } from "../../validation/common.js";
import {
  listProductsForAdmin,
  getProductForAdmin,
  createProduct,
  updateProduct,
  removeProduct,
} from "../../lib/products.js";
import { HttpError } from "../../lib/errors.js";
import { LOW_STOCK_THRESHOLD } from "../../config/settings.js";

// Mounted at /api/admin/products, behind requireAdmin (see ./index.js).
const router = Router();

function parseId(id) {
  const result = objectIdSchema.safeParse(id);
  if (!result.success) throw new HttpError(404, "Product not found");
  return result.data;
}

// GET /api/admin/products?q=
router.get("/", async (req, res) => {
  const q = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 100) : "";
  res.json({ products: await listProductsForAdmin(q), lowStockThreshold: LOW_STOCK_THRESHOLD });
});

// GET /api/admin/products/:id
router.get("/:id", async (req, res) => {
  res.json({ product: await getProductForAdmin(parseId(req.params.id)) });
});

// POST /api/admin/products
router.post("/", async (req, res) => {
  const input = productInputSchema.parse(req.body);
  res.status(201).json({ product: await createProduct(input) });
});

// PUT /api/admin/products/:id
router.put("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  const input = productInputSchema.parse(req.body);
  res.json({ product: await updateProduct(id, input) });
});

// DELETE /api/admin/products/:id -> { result: "deleted" | "deactivated" }
router.delete("/:id", async (req, res) => {
  res.json({ result: await removeProduct(parseId(req.params.id)) });
});

export default router;
