import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apiGet } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import StockStatus from "@/components/StockStatus";
import AddToCartButton from "@/components/AddToCartButton";

// generateMetadata and the page both need the product. cache() makes the
// second call during the same request reuse the first call's result, so
// the API is only asked once.
const getProduct = cache(async (slug) => {
  try {
    const { product } = await apiGet(`/api/products/${encodeURIComponent(slug)}`);
    return product;
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
});

// SEO: each product page gets its own title, description and share image.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.imageUrl, width: 800, height: 800, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound(); // shows ./not-found.js with a 404 status

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-zinc-500">
        <Link href="/products" className="hover:text-zinc-900">
          Shop
        </Link>
        {product.category && (
          <>
            {" / "}
            <Link href={`/products?category=${product.category.slug}`} className="hover:text-zinc-900">
              {product.category.name}
            </Link>
          </>
        )}
      </nav>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <img
          src={product.imageUrl}
          alt={product.name}
          width={800}
          height={800}
          className="aspect-square w-full rounded-lg border border-zinc-200 bg-zinc-100 object-cover"
        />

        <div>
          <p className="text-sm uppercase tracking-wide text-zinc-500">{product.category?.name}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">{product.name}</h1>
          <p className="mt-3 text-2xl font-semibold">{formatPrice(product.priceCents)}</p>
          <div className="mt-2">
            <StockStatus stock={product.stock} />
          </div>
          <AddToCartButton product={product} />
          <p className="mt-6 leading-relaxed text-zinc-700">{product.description}</p>
        </div>
      </div>
    </main>
  );
}
