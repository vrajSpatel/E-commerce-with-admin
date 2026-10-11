import Link from "next/link";
import { productsHref } from "@/lib/product-filters";

// Previous / Next links that keep every other filter in the URL.
export default function Pagination({ filters, page, totalPages }) {
  if (totalPages <= 1) return null;

  const linkClass = "rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-zinc-50";
  const disabledClass = "rounded-md border border-zinc-200 px-3 py-1.5 text-sm text-zinc-400";

  return (
    <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-4">
      {page > 1 ? (
        <Link href={productsHref({ ...filters, page: String(page - 1) })} className={linkClass}>
          Previous
        </Link>
      ) : (
        <span className={disabledClass}>Previous</span>
      )}

      <span className="text-sm text-zinc-600">
        Page {page} of {totalPages}
      </span>

      {page < totalPages ? (
        <Link href={productsHref({ ...filters, page: String(page + 1) })} className={linkClass}>
          Next
        </Link>
      ) : (
        <span className={disabledClass}>Next</span>
      )}
    </nav>
  );
}
