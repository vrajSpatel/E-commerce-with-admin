const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// Prices are stored as whole cents (12999); this is the only place they
// become dollars, and only for display: formatPrice(12999) -> "$129.99"
export function formatPrice(cents) {
  return usd.format(cents / 100);
}
