"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/cart/CartContext";
import QuantityStepper from "./QuantityStepper";

// The product page itself is a server component; only this part needs to
// run in the browser, because it reads and changes the cart.
export default function AddToCartButton({ product }) {
  const { items, loaded, addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const inCart = items.find((item) => item.productId === product.id)?.quantity ?? 0;
  const canAdd = product.stock - inCart; // how many more fit within the stock
  const selected = Math.min(quantity, canAdd);

  if (product.stock === 0) {
    return (
      <button disabled className="mt-6 w-full rounded-md bg-zinc-200 px-4 py-3 font-medium text-zinc-500 sm:w-auto">
        Out of stock
      </button>
    );
  }

  function handleAdd() {
    addItem(product, selected);
    setQuantity(1);
    setAdded(true);
  }

  return (
    <div className="mt-6 space-y-3">
      {canAdd > 0 ? (
        <div className="flex flex-wrap items-center gap-3">
          <QuantityStepper
            value={selected}
            max={canAdd}
            onChange={(next) => {
              setQuantity(next);
              setAdded(false);
            }}
          />
          <button
            type="button"
            onClick={handleAdd}
            disabled={!loaded}
            className="rounded-md bg-accent px-6 py-2 font-medium text-white hover:bg-accent-dark disabled:opacity-60"
          >
            Add to cart
          </button>
        </div>
      ) : (
        <p className="text-sm text-zinc-600">All {product.stock} available pairs are already in your cart.</p>
      )}

      {inCart > 0 && (
        <p className="text-sm text-zinc-600" role="status">
          {added ? "Added. " : ""}
          {inCart} in your cart.{" "}
          <Link href="/cart" className="font-medium text-accent hover:text-accent-dark">
            View cart
          </Link>
        </p>
      )}
    </div>
  );
}
