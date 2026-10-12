import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { apiGet, getCurrentUser } from "@/lib/api";
import { formatDate, formatPrice, orderNumber } from "@/lib/format";
import OrderStatusBadge from "@/components/OrderStatusBadge";

export const metadata = { title: "Order details" };

const STATUS_HELP = {
  PENDING_PAYMENT: "We're waiting for your payment to be confirmed.",
  PAID: "Payment received. We're getting your order ready.",
  SHIPPED: "Your order is on its way.",
  DELIVERED: "Your order has been delivered. Enjoy your new sneakers!",
  CANCELLED: "This order was cancelled.",
};

export default async function OrderPage({ params, searchParams }) {
  const { id } = await params;
  const { placed } = await searchParams;

  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=/orders/${id}`);

  let order;
  try {
    ({ order } = await apiGet(`/api/orders/${encodeURIComponent(id)}`));
  } catch (error) {
    if (error.status === 404) notFound(); // also for other customers' orders
    throw error;
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
      {/* The checkout redirects here with ?placed=1: this doubles as the confirmation page. */}
      {placed && (
        <div role="status" className="mb-6 rounded-lg border border-accent/30 bg-accent/5 p-4">
          <p className="font-semibold">Thank you! Your order has been placed.</p>
          <p className="mt-1 text-sm text-zinc-600">This is a demo store: no real payment was taken.</p>
        </div>
      )}

      <Link href="/orders" className="text-sm text-zinc-500 hover:text-zinc-900">
        ← My orders
      </Link>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">Order #{orderNumber(order.id)}</h1>
        <OrderStatusBadge status={order.status} />
      </div>
      <p className="mt-1 text-sm text-zinc-500">Placed on {formatDate(order.createdAt)}</p>
      <p className="mt-3 text-zinc-700">{STATUS_HELP[order.status]}</p>

      <div className="mt-6 rounded-lg border border-zinc-200 bg-white">
        <ul className="divide-y divide-zinc-200">
          {order.items.map((item) => (
            <li key={item.productId} className="flex justify-between gap-4 p-4 text-sm">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-zinc-500">
                  {item.quantity} × {formatPrice(item.unitPriceCents)}
                </p>
              </div>
              <span className="font-medium">{formatPrice(item.unitPriceCents * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-zinc-200 p-4 font-semibold">
          <span>Total</span>
          <span>{formatPrice(order.totalCents)}</span>
        </div>
      </div>

      <section className="mt-6 rounded-lg border border-zinc-200 bg-white p-4 text-sm">
        <h2 className="font-semibold">Shipping to</h2>
        <p className="mt-2 text-zinc-700">
          {order.shipping.name}
          <br />
          {order.shipping.address}
          <br />
          {order.shipping.city} {order.shipping.postalCode}
        </p>
      </section>
    </main>
  );
}
