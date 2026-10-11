import Link from "next/link";
import { apiGet } from "@/lib/api";
import { filtersToQuery } from "@/lib/product-filters";
import ProductGrid from "@/components/ProductGrid";
import Pagination from "@/components/Pagination";
import ProductFilters from "./ProductFilters";

export const metadata = {
  title: "Shop sneakers",
  description: "Browse running, basketball, lifestyle, skate and trail sneakers.",
};

// Rendered on the server for every request: the filters come from the URL,
// and the API does the searching, filtering, sorting and paging in MongoDB.
export default async function ProductsPage({ searchParams }) {
  const filters = await searchParams;
  const query = filtersToQuery(filters);

  const [{ products, pagination }, { categories }] = await Promise.all([
    apiGet(`/api/products?${query}`),
    apiGet("/api/categories"),
  ]);

  const activeCategory = categories.find((category) => category.slug === filters.category);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">
        {activeCategory ? `${activeCategory.name} sneakers` : "All sneakers"}
      </h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside>
          {/* The key makes React rebuild the form when the URL changes (for
              example after "Clear"), so the inputs show the current filters. */}
          <ProductFilters key={query} categories={categories} filters={filters} />
        </aside>

        <section aria-label="Products">
          <p className="mb-4 text-sm text-zinc-600">
            {pagination.totalCount} {pagination.totalCount === 1 ? "product" : "products"}
          </p>

          {products.length > 0 ? (
            <>
              <ProductGrid products={products} />
              <Pagination filters={filters} page={pagination.page} totalPages={pagination.totalPages} />
            </>
          ) : (
            <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center">
              <p className="font-medium">No sneakers match these filters.</p>
              <Link href="/products" className="mt-2 inline-block text-sm font-medium text-accent hover:text-accent-dark">
                Clear all filters
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
