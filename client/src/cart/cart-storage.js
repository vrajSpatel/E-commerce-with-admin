// Saves the cart in the browser's localStorage, so it survives page
// reloads and closing the tab. localStorage only stores text, so the
// items are saved as JSON.
const STORAGE_KEY = "sole-supply-cart";

function isValidItem(item) {
  return (
    item &&
    typeof item.productId === "string" &&
    typeof item.name === "string" &&
    Number.isInteger(item.priceCents) &&
    Number.isInteger(item.stock) &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}

export function readCart() {
  try {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    // Anyone can edit localStorage in dev tools, so drop anything malformed.
    return Array.isArray(items) ? items.filter(isValidItem) : [];
  } catch {
    // Broken JSON, or storage blocked (some private browsing modes)
    return [];
  }
}

export function writeCart(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage full or blocked: the cart still works until the page reloads.
  }
}
