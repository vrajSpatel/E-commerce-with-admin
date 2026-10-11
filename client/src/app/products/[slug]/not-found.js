import Link from "next/link";

// Shown when the product page calls notFound(): unknown or deactivated product.
export default function ProductNotFound() {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Sneaker not found</h1>
      <p className="mt-2 text-zinc-600">This product doesn&apos;t exist or is no longer available.</p>
      <Link
        href="/products"
        className="mt-6 inline-block rounded-md bg-accent px-4 py-2 font-medium text-white hover:bg-accent-dark"
      >
        Browse all sneakers
      </Link>
    </main>
  );
}
