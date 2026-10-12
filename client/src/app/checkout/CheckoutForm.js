"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/cart/CartContext";
import { apiRequest } from "@/lib/browser-api";
import { formatPrice } from "@/lib/format";
import TextField from "@/components/TextField";

export default function CheckoutForm({ defaultName }) {
  const router = useRouter();
  const { items, loaded, subtotalCents, clearCart } = useCart();
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [pending, setPending] = useState(false);

  if (!loaded) {
    return <p className="mt-6 text-zinc-500">Loading cart…</p>;
  }

  // While redirecting to the confirmation page, the cart is already empty.
  if (items.length === 0 && !pending) {
    return (
      <div className="mt-6 rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center">
        <p className="font-medium">Your cart is empty.</p>
        <Link href="/products" className="mt-2 inline-block text-sm font-medium text-accent hover:text-accent-dark">
          Start shopping
        </Link>
      </div>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    setPending(true);
    setError("");
    setFieldErrors({});

    try {
      const { order } = await apiRequest("/api/orders", {
        method: "POST",
        body: {
          // Only ids and quantities. The server looks up the real prices.
          items: items.map(({ productId, quantity }) => ({ productId, quantity })),
          shipping: {
            name: form.get("name"),
            address: form.get("address"),
            city: form.get("city"),
            postalCode: form.get("postalCode"),
          },
        },
      });
      clearCart();
      router.push(`/orders/${order.id}?placed=1`);
    } catch (err) {
      if (err.status === 401) {
        router.push("/login?next=/checkout");
        return;
      }
      setError(err.message);
      setFieldErrors(err.fields);
      setPending(false);
    }
  }

  return (
    <div className="mt-6 grid gap-8 md:grid-cols-[1fr_300px]">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-zinc-200 bg-white p-4">
        <h2 className="font-semibold">Shipping address</h2>

        {error && (
          <div role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}{" "}
            {/* Stock problems are fixed in the cart. */}
            {Object.keys(fieldErrors).length === 0 && (
              <Link href="/cart" className="font-medium underline">
                Review cart
              </Link>
            )}
          </div>
        )}

        <TextField label="Full name" name="name" autoComplete="name" defaultValue={defaultName} required error={fieldErrors["shipping.name"]} />
        <TextField label="Street address" name="address" autoComplete="street-address" required error={fieldErrors["shipping.address"]} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="City" name="city" autoComplete="address-level2" required error={fieldErrors["shipping.city"]} />
          <TextField label="Postal code" name="postalCode" autoComplete="postal-code" required error={fieldErrors["shipping.postalCode"]} />
        </div>

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-md bg-accent px-4 py-3 font-medium text-white hover:bg-accent-dark disabled:opacity-60"
        >
          {pending ? "Placing order…" : "Place order"}
        </button>
        <p className="text-center text-xs text-zinc-500">Payment integration coming soon.</p>
      </form>

      <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-4">
        <h2 className="font-semibold">Order summary</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {items.map((item) => (
            <li key={item.productId} className="flex justify-between gap-2">
              <span className="text-zinc-700">
                {item.name} × {item.quantity}
              </span>
              <span>{formatPrice(item.priceCents * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-zinc-200 pt-3 font-semibold">
          <span>Subtotal</span>
          <span>{formatPrice(subtotalCents)}</span>
        </div>
        <p className="mt-2 text-xs text-zinc-500">The final total is calculated from current prices when you place the order.</p>
      </aside>
    </div>
  );
}
