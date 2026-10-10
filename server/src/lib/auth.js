import User from "../models/User.js";
import { hashPassword, verifyPassword } from "./password.js";
import { HttpError } from "./errors.js";

// The only user fields that ever leave the server.
export function toPublicUser(user) {
  return { id: user._id.toString(), name: user.name, email: user.email, role: user.role };
}

// New accounts are always customers; the role can't be chosen by the client.
export async function registerUser({ name, email, password }) {
  try {
    return await User.create({ name, email, passwordHash: await hashPassword(password) });
  } catch (error) {
    // 11000 = duplicate key: the unique index on email rejected it.
    if (error.code === 11000) {
      throw new HttpError(409, "An account with this email already exists");
    }
    throw error;
  }
}

export async function loginUser({ email, password }) {
  const user = await User.findOne({ email }).select("+passwordHash");
  const passwordMatches = user && (await verifyPassword(password, user.passwordHash));

  // Same message for "no such email" and "wrong password", so attackers
  // can't use the login form to discover which emails have accounts.
  if (!passwordMatches) {
    throw new HttpError(401, "Invalid email or password");
  }
  return user;
}
