import { z } from "zod";

// Trim and lowercase first, then check the format, so " Alex@Example.com "
// is accepted and stored as "alex@example.com".
const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email"));

export const registerSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80, "Name is too long"),
  email,
  // bcrypt only uses the first 72 bytes of a password, so longer ones are rejected.
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must be at most 72 characters"),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required"),
});
