import { Router } from "express";
import { requireUser } from "../middleware/auth.js";
import { placeOrderSchema } from "../validation/orders.js";
import { objectIdSchema } from "../validation/common.js";
import { checkout, listOrdersForUser, getOrderForUser, toPublicOrder } from "../lib/orders.js";
import { HttpError } from "../lib/errors.js";

const router = Router();

// Every route here needs a logged-in customer (req.user).
router.use(requireUser);

// POST /api/orders  { items: [{ productId, quantity }], shipping: {...} }
router.post("/", async (req, res) => {
  const input = placeOrderSchema.parse(req.body);
  const order = await checkout(req.user._id, input);
  res.status(201).json({ order: toPublicOrder(order) });
});

// GET /api/orders: the logged-in customer's orders
router.get("/", async (req, res) => {
  const orders = await listOrdersForUser(req.user._id);
  res.json({ orders: orders.map(toPublicOrder) });
});

// GET /api/orders/:id: one of the logged-in customer's orders
router.get("/:id", async (req, res) => {
  const id = objectIdSchema.safeParse(req.params.id);
  const order = id.success ? await getOrderForUser(id.data, req.user._id) : null;
  if (!order) throw new HttpError(404, "Order not found");
  res.json({ order: toPublicOrder(order) });
});

export default router;
