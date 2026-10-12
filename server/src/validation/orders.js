import { z } from "zod";

const objectId = z.string().regex(/^[0-9a-f]{24}$/i, "Invalid product id");
const text = (label, max) => z.string().trim().min(1, `${label} is required`).max(max, `${label} is too long`);

// What the browser may send to place an order: product ids, quantities and
// a shipping address. Nothing else. z.object() drops unknown keys, so any
// priceCents or totalCents the browser includes never reaches placeOrder().
export const placeOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: objectId,
        quantity: z.number().int().min(1).max(100),
      })
    )
    .min(1, "Your cart is empty")
    .max(50, "Too many different products in one order")
    .refine(
      (items) => new Set(items.map((item) => item.productId)).size === items.length,
      "Each product can only appear once"
    ),
  shipping: z.object({
    name: text("Name", 100),
    address: text("Address", 200),
    city: text("City", 100),
    postalCode: z
      .string()
      .trim()
      .min(3, "Postal code is too short")
      .max(12, "Postal code is too long"),
  }),
});

export const orderIdSchema = objectId;
