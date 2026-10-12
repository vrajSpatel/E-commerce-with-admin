import { Router } from "express";
import { requireAdmin } from "../../middleware/auth.js";
import productRoutes from "./products.js";

const router = Router();

// Runs before every route in this router: no admin route can be reached
// without passing the check, even if someone forgets to add it to one.
router.use(requireAdmin);

router.use("/products", productRoutes);

export default router;
