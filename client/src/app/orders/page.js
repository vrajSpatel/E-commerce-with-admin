import Link from "next/link";
import { redirect } from "next/navigation";
import { apiGet, getCurrentUser } from "@/lib/api";
import { formatDate, formatPrice, orderNumber } from "@/lib/format";
import OrderStatusBadge from "@/components/OrderStatusBadge";

export const metadata = { title: "My orders" };

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/orders");

  const { orders } = await apiGet("/api/orders");

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">My orders</h1>

      {orders.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center">
          <p className="font-medium">You haven&apos;t placed any orders yet.</p>
          <Link href="/products" className="mt-2 inline-block text-sm font-medium text-accent hover:text-accent-dark">
            Start shopping
          </Link>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
          {orders.map((order) => {
            const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
            return (
              <li key={order.id}>
                <Link href={`/orders/${order.id}`} className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-zinc-50">
                  <div>
                    <p className="font-medium">Order #{orderNumber(order.id)}</p>
                    <p className="text-sm text-zinc-500">
                      {formatDate(order.createdAt)} · {itemCount} {itemCount === 1 ? "item" : "items"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <OrderStatusBadge status={order.status} />
                    <span className="font-semibold">{formatPrice(order.totalCents)}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
