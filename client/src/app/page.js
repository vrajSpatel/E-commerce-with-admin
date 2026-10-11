import Link from "next/link";
import { apiGet } from "@/lib/api";
import ProductGrid from "@/components/ProductGrid";

const NEWEST_COUNT = 8;

export default async function HomePage() {
  const [{ categories }, { products }] = await Promise.all([
    apiGet("/api/categories"),
    apiGet(`/api/products?sort=newest&limit=${NEWEST_COUNT}`),
  ]);

  return (
    <main className="flex-1">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <h1 className="max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Sneakers for every run, court and street.
          </h1>
          <p className="mt-4 max-w-lg text-lg text-zinc-600">
            Running, basketball, lifestyle, skate and trail shoes, picked for comfort and built to last.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-block rounded-md bg-accent px-5 py-3 font-medium text-white hover:bg-accent-dark"
          >
            Shop all sneakers
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12">
        <section aria-labelledby="categories-heading">
          <h2 id="categories-heading" className="text-xl font-semibold tracking-tight">
            Shop by category
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/products?category=${category.slug}`}
                className="rounded-lg border border-zinc-200 bg-white px-4 py-6 text-center font-medium hover:border-accent hover:text-accent"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="newest-heading">
          <div className="flex items-baseline justify-between">
            <h2 id="newest-heading" className="text-xl font-semibold tracking-tight">
              New arrivals
            </h2>
            <Link href="/products" className="text-sm font-medium text-accent hover:text-accent-dark">
              View all
            </Link>
          </div>
          <div className="mt-4">
            <ProductGrid products={products} />
          </div>
        </section>
      </div>
    </main>
  );
}
