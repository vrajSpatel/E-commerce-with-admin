import express from "express";
import healthRoutes from "./routes/health.js";
import { notFound, errorHandler } from "./middleware/errors.js";

const app = express();

// Parse JSON request bodies into req.body.
app.use(express.json());

app.use("/api/health", healthRoutes);

// These two must come last: they only run if nothing above handled the request.
app.use(notFound);
app.use(errorHandler);

export default app;
