// Mongoose's Number type happily accepts 9.99, so money (in cents) and
// counts like stock and quantity use this extra check.
export const wholeNumber = {
  validator: Number.isInteger,
  message: "{PATH} must be a whole number",
};
