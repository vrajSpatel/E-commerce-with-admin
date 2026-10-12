// MOCK — replace with a real payment gateway (see incomplete.md)
//
// Pretends to charge the customer and always succeeds. With a real gateway
// such as Stripe Checkout, the customer pays on the gateway's own page and
// the result arrives later through a webhook, which then calls
// markOrderPaid(orderId) from lib/orders.js.
export async function confirmPayment(order) {
  return { success: true, reference: `mock_${order._id}` };
}
