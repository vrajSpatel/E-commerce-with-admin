// The product list's filters live in the URL (/products?category=running&sort=price-asc),
// so any filtered view can be bookmarked, shared or opened in a new tab.
const FILTER_KEYS = ["q", "category", "minPrice", "maxPrice", "sort", "page"];

// Builds a clean query string: skips empty values and defaults
// (sort=newest, page=1) so URLs stay short.
export function filtersToQuery(filters) {
  const query = new URLSearchParams();

  for (const key of FILTER_KEYS) {
    const value = filters[key];
    if (typeof value !== "string" || value.trim() === "") continue;
    if (key === "sort" && value === "newest") continue;
    if (key === "page" && value === "1") continue;
    query.set(key, value.trim());
  }
  return query.toString();
}

export function productsHref(filters) {
  const query = filtersToQuery(filters);
  return query ? `/products?${query}` : "/products";
}
