import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { HttpError } from "./errors.js";
import { confirmPayment } from "./payment.js";

// The order fields the storefront and admin receive.
export function toPublicOrder(order) {
  return {
    id: order._id.toString(),
    status: order.status,
    items: order.items.map((item) => ({
      productId: item.product.toString(),
      name: item.name,
      unitPriceCents: item.unitPriceCents,
      quantity: item.quantity,
    })),
    totalCents: order.totalCents,
    shipping: {
      name: order.shipping.name,
      address: order.shipping.address,
      city: order.shipping.city,
      postalCode: order.shipping.postalCode,
    },
    createdAt: order.createdAt,
  };
}

// Creates an order. The browser only sends product ids and quantities;
// prices and the total are worked out here from the database.
//
// Either the whole order is placed, or nothing changes: if any item is out
// of stock (or saving the order fails), the stock already taken for the
// earlier items is put back before the error is passed on.
export async function placeOrder(userId, { items, shipping }) {
  const taken = []; // stock we've already taken, so we can give it back
  const orderItems = [];

  try {
    for (const { productId, quantity } of items) {
      // Conditional update: take the stock ONLY IF the product is active and
      // has enough left. MongoDB checks and changes the document in one
      // atomic step, so two customers can never both get the last pair.
      const product = await Product.findOneAndUpdate(
        { _id: productId, isActive: true, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } },
        { returnDocument: "after" }
      );

      if (!product) {
        throw await outOfStockError(productId);
      }
      taken.push({ productId, quantity });

      // Price snapshot read from the database at the moment of purchase.
      orderItems.push({
        product: product._id,
        name: product.name,
        unitPriceCents: product.priceCents,
        quantity,
      });
    }

    const totalCents = orderItems.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);

    return await Order.create({ user: userId, items: orderItems, totalCents, shipping, status: "PENDING_PAYMENT" });
  } catch (error) {
    await restock(taken);
    throw error;
  }
}

// Gives stock back: used when an order fails halfway, and when an order is
// cancelled.
export async function restock(items) {
  for (const { productId, quantity } of items) {
    await Product.updateOne({ _id: productId }, { $inc: { stock: quantity } });
  }
}

// Explains why a conditional update matched nothing.
async function outOfStockError(productId) {
  const product = await Product.findById(productId).lean();

  if (!product || !product.isActive) {
    return new HttpError(409, "A product in your cart is no longer available. Please review your cart.");
  }
  if (product.stock === 0) {
    return new HttpError(409, `${product.name} is sold out. Please remove it from your cart.`);
  }
  return new HttpError(409, `Only ${product.stock} left of ${product.name}. Please update your cart.`);
}

// The ONLY way an order becomes PAID. Atomic and safe to call twice (for
// example, if a payment webhook is delivered again): the update only
// matches while the order is still PENDING_PAYMENT.
export async function markOrderPaid(orderId) {
  const order = await Order.findOneAndUpdate(
    { _id: orderId, status: "PENDING_PAYMENT" },
    { $set: { status: "PAID" } },
    { returnDocument: "after" }
  );
  if (order) return order;

  // Nothing matched: the order is missing, already paid, or cancelled.
  const existing = await Order.findById(orderId);
  if (!existing) throw new HttpError(404, "Order not found");
  if (existing.status === "CANCELLED") {
    throw new HttpError(409, "This order was cancelled and can't be paid");
  }
  return existing; // already PAID (or further along): nothing to do
}

// The checkout flow: reserve stock and create the order, take payment
// (mocked), then mark the order paid.
export async function checkout(userId, input) {
  const order = await placeOrder(userId, input);

  const payment = await confirmPayment(order);
  if (!payment.success) {
    return order; // stays PENDING_PAYMENT
  }

  return markOrderPaid(order._id);
}

// "My Orders": only this customer's orders, newest first (uses the
// { user, createdAt } index).
export function listOrdersForUser(userId) {
  return Order.find({ user: userId }).sort({ createdAt: -1 }).lean();
}

// Filtering by user as well as id means customers can't open someone
// else's order by guessing its id; they get "not found" instead.
export function getOrderForUser(orderId, userId) {
  return Order.findOne({ _id: orderId, user: userId }).lean();
}
