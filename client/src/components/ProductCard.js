import Link from "next/link";
import { formatPrice } from "@/lib/format";
import StockStatus from "./StockStatus";

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-lg border border-zinc-200 bg-white transition-shadow hover:shadow-md"
    >
      {/* A plain <img> works with any image URL an admin enters. next/image would
          need every image host listed in next.config.mjs. */}
      <img
        src={product.imageUrl}
        alt={product.name}
        width={800}
        height={800}
        loading="lazy"
        className="aspect-square w-full bg-zinc-100 object-cover"
      />
      <div className="space-y-1 p-3">
        <p className="text-xs uppercase tracking-wide text-zinc-500">{product.category?.name}</p>
        <h3 className="font-medium text-zinc-900 group-hover:text-accent">{product.name}</h3>
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold">{formatPrice(product.priceCents)}</span>
          <StockStatus stock={product.stock} />
        </div>
      </div>
    </Link>
  );
}
