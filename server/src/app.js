import express from "express";
import cookieParser from "cookie-parser";
import healthRoutes from "./routes/health.js";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import categoryRoutes from "./routes/categories.js";
import orderRoutes from "./routes/orders.js";
import adminRoutes from "./routes/admin/index.js";
import { notFound, errorHandler } from "./middleware/errors.js";

const app = express();

// Parse JSON request bodies into req.body.
app.use(express.json());
// Parse cookies into req.cookies, and verify signed ones into req.signedCookies.
app.use(cookieParser(process.env.SESSION_SECRET));

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);

// These two must come last: they only run if nothing above handled the request.
app.use(notFound);
app.use(errorHandler);

export default app;
