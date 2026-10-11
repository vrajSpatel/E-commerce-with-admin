import mongoose from "mongoose";
import { wholeNumber } from "./validators.js";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    // URL-friendly id, e.g. /products/stride-pro-3
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    // Money is stored in whole cents (12999 = $129.99) to avoid floating-point
    // rounding errors. It's only turned into dollars for display.
    priceCents: { type: Number, required: true, min: 0, validate: wholeNumber },
    stock: { type: Number, required: true, min: 0, validate: wholeNumber },
    imageUrl: { type: String, required: true },
    // A reference: stores the category's _id, like a foreign key in SQL.
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    // Products that have orders are deactivated (hidden from the store), never deleted.
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Indexes for the product list's filters and sorts, so MongoDB can find
// matching products without scanning the whole collection. The sort indexes
// include _id because every sort uses _id as a tiebreaker (see lib/products.js);
// an index on createdAt alone can't return documents in that exact order.
productSchema.index({ category: 1 });
productSchema.index({ priceCents: 1, _id: 1 }); // read backwards for "price high to low"
productSchema.index({ createdAt: -1, _id: -1 });
// Text index: lets name search run inside MongoDB with $text.
productSchema.index({ name: "text" });

export default mongoose.model("Product", productSchema);
