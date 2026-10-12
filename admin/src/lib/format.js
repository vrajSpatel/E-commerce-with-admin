const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// 12999 -> "$129.99"
export function formatPrice(cents) {
  return usd.format(cents / 100);
}

// The product form shows dollars ("129.99"), but the API works in cents (12999).
// Math.round fixes floating-point results like 19.99 * 100 = 1998.9999999999998.
export function dollarsToCents(text) {
  return Math.round(Number(text) * 100);
}

export function centsToDollars(cents) {
  return (cents / 100).toFixed(2);
}
