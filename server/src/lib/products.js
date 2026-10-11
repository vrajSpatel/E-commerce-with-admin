import Product from "../models/Product.js";
import Category from "../models/Category.js";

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
