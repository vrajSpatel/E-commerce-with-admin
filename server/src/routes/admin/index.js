import { Router } from "express";
import { requireAdmin } from "../../middleware/auth.js";

const router = Router();

// Runs before every route in this router: no admin route can be reached
// without passing the check, even if someone forgets to add it to one.
router.use(requireAdmin);

// Admin routes (products, orders, reports) are mounted here in later steps.

export default router;
