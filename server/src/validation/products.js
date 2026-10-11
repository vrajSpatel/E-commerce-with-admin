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
