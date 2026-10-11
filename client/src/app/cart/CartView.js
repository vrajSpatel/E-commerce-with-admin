"use client";

import Link from "next/link";
import { useCart } from "@/cart/CartContext";
import { formatPrice } from "@/lib/format";
import QuantityStepper from "@/components/QuantityStepper";

export default function CartView() {
  const { items, loaded, subtotalCents, setQuantity, removeItem } = useCart();

  if (!loaded) {
    return <p className="mt-6 text-zinc-500">Loading cart…</p>;
  }

  if (items.length === 0) {
    return (
      <div className="mt-6 rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center">
        <p className="font-medium">Your cart is empty.</p>
        <Link href="/products" className="mt-2 inline-block text-sm font-medium text-accent hover:text-accent-dark">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-6 grid gap-8 md:grid-cols-[1fr_280px]">
      <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
        {items.map((item) => (
          <li key={item.productId} className="flex gap-4 p-4">
            <img
              src={item.imageUrl}
              alt={item.name}
              width={96}
              height={96}
              className="h-20 w-20 flex-none rounded-md bg-zinc-100 object-cover sm:h-24 sm:w-24"
            />
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex justify-between gap-2">
                <Link href={`/products/${item.slug}`} className="font-medium hover:text-accent">
                  {item.name}
                </Link>
                <span className="font-semibold">{formatPrice(item.priceCents * item.quantity)}</span>
              </div>
              <p className="text-sm text-zinc-500">{formatPrice(item.priceCents)} each</p>
              <div className="flex flex-wrap items-center gap-4">
                <QuantityStepper
                  value={item.quantity}
                  max={item.stock}
                  onChange={(quantity) => setQuantity(item.productId, quantity)}
                  label={`Quantity of ${item.name}`}
                />
                <button
                  type="button"
                  onClick={() => removeItem(item.productId)}
                  className="text-sm font-medium text-zinc-500 hover:text-zinc-900"
                >
                  Remove
                </button>
              </div>
              {item.quantity >= item.stock && (
                <p className="text-xs text-zinc-500">That&apos;s all we have in stock.</p>
              )}
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-4">
        <div className="flex justify-between">
          <span className="text-zinc-600">Subtotal</span>
          <span className="font-semibold">{formatPrice(subtotalCents)}</span>
        </div>
        <p className="mt-2 text-xs text-zinc-500">Prices and stock are confirmed when you place your order.</p>
        <Link
          href="/checkout"
          className="mt-4 block rounded-md bg-accent px-4 py-2 text-center font-medium text-white hover:bg-accent-dark"
        >
          Go to checkout
        </Link>
      </aside>
    </div>
  );
}
