// Shown on product cards and product pages.
const FEW_LEFT = 5;

export default function StockStatus({ stock }) {
  if (stock === 0) {
    return <span className="text-sm font-medium text-zinc-500">Out of stock</span>;
  }
  if (stock <= FEW_LEFT) {
    return <span className="text-sm font-medium text-accent">Only {stock} left</span>;
  }
  return <span className="text-sm text-zinc-600">In stock</span>;
}
