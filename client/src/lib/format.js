const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });

// Prices are stored as whole cents (12999); this is the only place they
// become dollars, and only for display: formatPrice(12999) -> "$129.99"
export function formatPrice(cents) {
  return usd.format(cents / 100);
}

// "2026-10-11T14:03:00.000Z" -> "Oct 11, 2026"
export function formatDate(isoString) {
  return shortDate.format(new Date(isoString));
}

// A short, readable order number from the database id: the last 8 characters.
export function orderNumber(orderId) {
  return orderId.slice(-8).toUpperCase();
}
