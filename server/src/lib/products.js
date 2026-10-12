import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Order from "../models/Order.js";
import { HttpError } from "./errors.js";
import { slugify } from "./slugify.js";

// Each sort ends with _id so products with the same price or date always
// come back in the same order. Without it, pagination could show a product
// on two pages, or skip one. Each sort matches an index in models/Product.js.
const SORTS = {
  newest: { createdAt: -1, _id: -1 },
  "price-asc": { priceCents: 1, _id: 1 },
  "price-desc": { priceCents: -1, _id: -1 },
};

// The product fields the storefront and admin receive.
export function toPublicProduct(product) {
  return {
    id: product._id.toString(),
    name: product.name,
    slug: product.slug,
    description: product.description,
    priceCents: product.priceCents,
    stock: product.stock,
    imageUrl: product.imageUrl,
    category: product.category ? { name: product.category.name, slug: product.category.slug } : null,
  };
}

export async function listCategories() {
  const categories = await Category.find().sort({ name: 1 }).lean();
  return categories.map((category) => ({ name: category.name, slug: category.slug }));
}

// Filtering, sorting and paging all happen inside MongoDB, so only one page
// of products ever leaves the database.
export async function listProducts({ q, category, minPrice, maxPrice, sort, page, limit }) {
  const filter = { isActive: true };

  if (category) {
    const found = await Category.findOne({ slug: category }).lean();
    if (!found) return emptyPage(page, limit);
    filter.category = found._id;
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.priceCents = {};
    if (minPrice !== undefined) filter.priceCents.$gte = Math.round(minPrice * 100);
    if (maxPrice !== undefined) filter.priceCents.$lte = Math.round(maxPrice * 100);
  }

  // Uses the text index on name. Matches whole words ("trail" finds
  // "Ridgeback Trail"), ignoring case.
  if (q) {
    filter.$text = { $search: q };
  }

  // Run the page query and the count at the same time.
  const [products, totalCount] = await Promise.all([
    Product.find(filter)
      .sort(SORTS[sort])
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("category", "name slug")
      .lean(),
    Product.countDocuments(filter),
  ]);

  return {
    products: products.map(toPublicProduct),
    pagination: { page, pageSize: limit, totalCount, totalPages: Math.ceil(totalCount / limit) },
  };
}

function emptyPage(page, limit) {
  return { products: [], pagination: { page, pageSize: limit, totalCount: 0, totalPages: 0 } };
}

// One product for the storefront. Deactivated products count as not found.
export async function getProductBySlug(slug) {
  const product = await Product.findOne({ slug, isActive: true }).populate("category", "name slug").lean();
  return product ? toPublicProduct(product) : null;
}

// ---- Admin ----

// Admins also see whether a product is active.
function toAdminProduct(product) {
  return { ...toPublicProduct(product), isActive: product.isActive };
}

// All products, active or not, sorted by name. The optional search uses
// the same text index as the storefront.
export async function listProductsForAdmin(q) {
  const filter = q ? { $text: { $search: q } } : {};
  const products = await Product.find(filter).sort({ name: 1 }).populate("category", "name slug").lean();
  return products.map(toAdminProduct);
}

export async function getProductForAdmin(id) {
  const product = await Product.findById(id).populate("category", "name slug").lean();
  if (!product) throw new HttpError(404, "Product not found");
  return toAdminProduct(product);
}

// The form sends the category's slug; the product stores its _id.
async function findCategoryId(slug) {
  const category = await Category.findOne({ slug }).lean();
  if (!category) throw new HttpError(400, "Choose a valid category");
  return category._id;
}

export async function createProduct(input) {
  const category = await findCategoryId(input.category);
  try {
    const product = await Product.create({ ...input, category, slug: slugify(input.name) });
    return getProductForAdmin(product._id);
  } catch (error) {
    // The slug is unique, so two products can't have the same name.
    if (error.code === 11000) throw new HttpError(409, "A product with this name already exists");
    throw error;
  }
}

// The slug stays the same when the name changes, so links that customers
// already shared keep working.
export async function updateProduct(id, input) {
  const category = await findCategoryId(input.category);
  const product = await Product.findByIdAndUpdate(id, { ...input, category });
  if (!product) throw new HttpError(404, "Product not found");
  return getProductForAdmin(id);
}

// Products that appear in any order are only deactivated (hidden from the
// store), so old orders still point at a real product. Products nobody
// ordered can be deleted for real.
export async function removeProduct(id) {
  const hasOrders = await Order.exists({ "items.product": id });

  if (hasOrders) {
    const product = await Product.findByIdAndUpdate(id, { isActive: false });
    if (!product) throw new HttpError(404, "Product not found");
    return "deactivated";
  }

  const product = await Product.findByIdAndDelete(id);
  if (!product) throw new HttpError(404, "Product not found");
  return "deleted";
}
