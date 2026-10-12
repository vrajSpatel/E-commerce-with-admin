const STATUS = {
  PENDING_PAYMENT: { label: "Awaiting payment", className: "bg-zinc-100 text-zinc-700" },
  PAID: { label: "Paid", className: "bg-accent/10 text-accent-dark" },
  SHIPPED: { label: "Shipped", className: "bg-accent text-white" },
  DELIVERED: { label: "Delivered", className: "bg-zinc-900 text-white" },
  CANCELLED: { label: "Cancelled", className: "bg-zinc-100 text-zinc-500" },
};

export default function OrderStatusBadge({ status }) {
  const { label, className } = STATUS[status] ?? { label: status, className: "bg-zinc-100 text-zinc-700" };
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>{label}</span>;
}
