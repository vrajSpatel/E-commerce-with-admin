"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { productsHref } from "@/lib/product-filters";

const inputClass =
  "mt-1 block w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

// The filter form. Submitting it doesn't fetch anything itself: it only
// changes the URL. The server-rendered page then reads the new URL and
// asks the API for matching products.
export default function ProductFilters({ categories, filters }) {
  const router = useRouter();

  function applyFilters(form) {
    const values = Object.fromEntries(new FormData(form));
    // No "page" field in the form, so any change starts again at page 1.
    router.push(productsHref(values));
  }

  function handleSubmit(event) {
    event.preventDefault();
    applyFilters(event.currentTarget);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-zinc-200 bg-white p-4">
      <label className="block">
        <span className="text-sm font-medium text-zinc-700">Search</span>
        <input
          name="q"
          type="search"
          placeholder="e.g. trail"
          defaultValue={filters.q ?? ""}
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-zinc-700">Category</span>
        <select name="category" defaultValue={filters.category ?? ""} className={inputClass}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <fieldset>
        <legend className="text-sm font-medium text-zinc-700">Price (USD)</legend>
        <div className="mt-1 grid grid-cols-2 gap-2">
          <input
            name="minPrice"
            type="number"
            min="0"
            placeholder="Min"
            aria-label="Minimum price"
            defaultValue={filters.minPrice ?? ""}
            className={inputClass}
          />
          <input
            name="maxPrice"
            type="number"
            min="0"
            placeholder="Max"
            aria-label="Maximum price"
            defaultValue={filters.maxPrice ?? ""}
            className={inputClass}
          />
        </div>
      </fieldset>

      <label className="block">
        <span className="text-sm font-medium text-zinc-700">Sort by</span>
        {/* Sorting applies right away, without pressing the button. */}
        <select
          name="sort"
          defaultValue={filters.sort ?? "newest"}
          onChange={(event) => applyFilters(event.currentTarget.form)}
          className={inputClass}
        >
          <option value="newest">Newest</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </label>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="flex-1 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
        >
          Apply filters
        </button>
        <Link href="/products" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
          Clear
        </Link>
      </div>
    </form>
  );
}
