import mongoose from "mongoose";

export const ROLES = ["CUSTOMER", "ADMIN"];

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    // unique creates a unique index: MongoDB itself rejects a second user with the same email.
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // select: false means queries never return the hash unless they ask for it
    // with .select("+passwordHash"), so it can't leak into an API response by accident.
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, default: "CUSTOMER" },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
