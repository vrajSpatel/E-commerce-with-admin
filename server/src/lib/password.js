import bcrypt from "bcrypt";

// How slow hashing is: each +1 doubles the work. 12 takes a fraction of a
// second, which is unnoticeable at login but makes guessing millions of
// passwords impractical.
const SALT_ROUNDS = 12;

export function hashPassword(plainPassword) {
  return bcrypt.hash(plainPassword, SALT_ROUNDS);
}

export function verifyPassword(plainPassword, passwordHash) {
  return bcrypt.compare(plainPassword, passwordHash);
}
