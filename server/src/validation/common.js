import { z } from "zod";

// A MongoDB ObjectId as text: 24 hexadecimal characters. Checking this first
// turns a bad id in the URL into a clean 404 instead of a database error.
export const objectIdSchema = z.string().regex(/^[0-9a-f]{24}$/i, "Invalid id");
