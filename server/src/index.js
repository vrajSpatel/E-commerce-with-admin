import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 5050;

// Without the secret, session cookies can't be signed or verified.
if (!process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET is not set. Copy server/.env.example to server/.env.");
}

// Connect first, so the API never accepts requests it can't serve.
await connectDB();

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
