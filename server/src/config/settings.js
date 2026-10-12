// Products with this many pairs or fewer are highlighted as "low stock" in
// the admin panel. Set LOW_STOCK_THRESHOLD in .env to change it.
export const LOW_STOCK_THRESHOLD = Number(process.env.LOW_STOCK_THRESHOLD) || 5;
