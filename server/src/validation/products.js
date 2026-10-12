import { z } from "zod";

export const SORT_OPTIONS = ["newest", "price-asc", "price-desc"];
export const PAGE_SIZE = 12;

// Query strings are always text, and an empty form field arrives as "".
const emptyToUndefined = (value) => (value === "" ? undefined : value);

// Prices in the URL are in dollars ("?maxPrice=150"); they're turned into cents later.
const dollars = z
  .preprocess(emptyToUndefined, z.coerce.number().min(0).max(100000).optional())
  .catch(undefined);

// Filters for GET /api/products. These come from shareable URLs, so a bad
// value (?page=abc, ?sort=hack) falls back to a default instead of failing.
// Anything that isn't a plain string, like category[$ne]=x, is dropped.
export const productQuerySchema = z.object({
  q: z.string().trim().max(100).optional().catch(undefined),
  category: z.string().trim().max(50).optional().catch(undefined),
  minPrice: dollars,
  maxPrice: dollars,
  sort: z.enum(SORT_OPTIONS).catch("newest"),
  page: z.coerce.number().int().min(1).max(1000).catch(1),
  limit: z.coerce.number().int().min(1).max(24).catch(PAGE_SIZE),
});

// What the admin form sends to create or edit a product. Unlike the URL
// filters above, mistakes here are reported back so the admin can fix them.
export const productInputSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name is too long"),
  description: z.string().trim().min(1, "Description is required").max(2000, "Description is too long"),
  priceCents: z
    .number({ error: "Enter a price" })
    .int("Price must be in whole cents")
    .min(0, "Price can't be negative")
    .max(1000000, "Price is too high"),
  stock: z
    .number({ error: "Enter the stock" })
    .int("Stock must be a whole number")
    .min(0, "Stock can't be negative")
    .max(100000, "Stock is too high"),
  // Only http/https links, so something like "javascript:..." can't be saved.
  imageUrl: z.url({ protocol: /^https?$/, error: "Enter a valid image URL (http or https)" }),
  category: z.string().trim().min(1, "Choose a category"), // the category's slug
  isActive: z.boolean(),
});
