"use client";

import Link from "next/link";
import { useCart } from "@/cart/CartContext";

// Lives inside the (server) header, but needs the cart, so it's a client component.
export default function CartLink() {
  const { itemCount } = useCart();

  return (
    <Link href="/cart" className="font-medium text-zinc-700 hover:text-zinc-900">
      Cart
      {itemCount > 0 && (
        <span className="ml-1 rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-white">
          {itemCount}
        </span>
      )}
    </Link>
  );
}
