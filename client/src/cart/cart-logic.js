// Pure functions for the cart: they take the current items and return new
// items, without touching React or localStorage. That keeps the rules
// (like "never more than the stock") in one place and easy to test.
//
// A cart item: { productId, slug, name, imageUrl, priceCents, stock, quantity }
// The price is only for display. Checkout re-reads every price from the
// database and ignores what the browser sends.

function snapshot(product) {
  return {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    imageUrl: product.imageUrl,
    priceCents: product.priceCents,
    stock: product.stock,
  };
}

function clamp(quantity, max) {
  return Math.max(1, Math.min(quantity, max));
}

export function addToCart(items, product, quantity) {
  if (product.stock < 1) return items;

  const existing = items.find((item) => item.productId === product.id);
  if (!existing) {
    return [...items, { ...snapshot(product), quantity: clamp(quantity, product.stock) }];
  }

  // Adding again also refreshes the stored price and stock.
  return items.map((item) =>
    item.productId === product.id
      ? { ...snapshot(product), quantity: clamp(item.quantity + quantity, product.stock) }
      : item
  );
}

export function setItemQuantity(items, productId, quantity) {
  return items.map((item) =>
    item.productId === productId ? { ...item, quantity: clamp(quantity, item.stock) } : item
  );
}

export function removeFromCart(items, productId) {
  return items.filter((item) => item.productId !== productId);
}

export function countItems(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function subtotalCents(items) {
  return items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
}
