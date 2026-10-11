import { Router } from "express";
import { productQuerySchema } from "../validation/products.js";
import { listProducts, getProductBySlug } from "../lib/products.js";
import { HttpError } from "../lib/errors.js";

const router = Router();

// GET /api/products?q=&category=&minPrice=&maxPrice=&sort=&page=&limit=
router.get("/", async (req, res) => {
  const filters = productQuerySchema.parse(req.query);
  res.json(await listProducts(filters));
});

// GET /api/products/:slug
router.get("/:slug", async (req, res) => {
  const product = await getProductBySlug(req.params.slug);
  if (!product) throw new HttpError(404, "Product not found");
  res.json({ product });
});

export default router;
