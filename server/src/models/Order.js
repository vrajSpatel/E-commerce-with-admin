import mongoose from "mongoose";
import { wholeNumber } from "./validators.js";

export const ORDER_STATUSES = ["PENDING_PAYMENT", "PAID", "SHIPPED", "DELIVERED", "CANCELLED"];

// Line items are embedded inside the order, not stored in their own
// collection: they belong to one order and are always read together with it.
const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    // Snapshots copied from the product when the order is placed. If the
    // product's price or name changes later, the order still shows what the
    // customer actually bought and paid.
    name: { type: String, required: true },
    unitPriceCents: { type: Number, required: true, min: 0, validate: wholeNumber },
    quantity: { type: Number, required: true, min: 1, validate: wholeNumber },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: {
      type: [orderItemSchema],
      validate: {
        validator: (items) => items.length > 0,
        message: "An order needs at least one item",
      },
    },
    status: { type: String, enum: ORDER_STATUSES, default: "PENDING_PAYMENT" },
    totalCents: { type: Number, required: true, min: 0, validate: wholeNumber },
    shipping: {
      name: { type: String, required: true, trim: true },
      address: { type: String, required: true, trim: true },
      city: { type: String, required: true, trim: true },
      postalCode: { type: String, required: true, trim: true },
    },
  },
  { timestamps: true }
);

// Admin order list: filter by status, newest first.
orderSchema.index({ status: 1, createdAt: -1 });
// "My Orders": one customer's orders, newest first.
orderSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model("Order", orderSchema);
