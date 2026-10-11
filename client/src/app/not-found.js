import Link from "next/link";

export const metadata = { title: "Page not found" };

// Shown for any URL that doesn't match a page.
export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 text-center">
      <p className="text-sm font-medium text-accent">404</p>
      <h1 className="mt-1 text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-2 text-zinc-600">The page you&apos;re looking for doesn&apos;t exist.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="rounded-md border border-zinc-300 bg-white px-4 py-2 font-medium hover:bg-zinc-50">
          Home
        </Link>
        <Link href="/products" className="rounded-md bg-accent px-4 py-2 font-medium text-white hover:bg-accent-dark">
          Shop sneakers
        </Link>
      </div>
    </main>
  );
}
