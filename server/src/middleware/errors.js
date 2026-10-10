import { z } from "zod";

// Runs when no route matched the request.
export function notFound(req, res) {
  res.status(404).json({ error: "Not found" });
}

// Express knows this is an error handler because it takes four arguments.
// In Express 5, an error thrown (or a rejected promise) inside any async
// route ends up here automatically.
export function errorHandler(err, req, res, next) {
  // Invalid input: send each field's first message, e.g. { email: "Enter a valid email" }
  if (err instanceof z.ZodError) {
    const { fieldErrors } = z.flattenError(err);
    const fields = Object.fromEntries(
      Object.entries(fieldErrors).map(([field, messages]) => [field, messages[0]])
    );
    return res.status(400).json({ error: "Please check the highlighted fields", fields });
  }

  const status = err.status || 500;

  if (status === 500) {
    console.error(err);
  }

  // Never leak internal details (stack traces, database errors) to the browser.
  res.status(status).json({
    error: status === 500 ? "Something went wrong" : err.message,
  });
}
