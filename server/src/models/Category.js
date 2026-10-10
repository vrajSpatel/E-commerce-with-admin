import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    // URL-friendly id, e.g. "running" in /products?category=running
    slug: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);
