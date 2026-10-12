# What's not finished yet

A running list of known gaps, so nothing is hidden.

## Payment gateway (to do)

Checkout works end to end, but payment is **mocked**: [server/src/lib/payment.js](server/src/lib/payment.js) has `confirmPayment(order)`, which always succeeds. The current flow:

```text
POST /api/orders -> placeOrder()       stock reserved, order saved as PENDING_PAYMENT
                 -> confirmPayment()    MOCK: always succeeds
                 -> markOrderPaid()     PENDING_PAYMENT -> PAID (atomic, safe to call twice)
```

What's left to take real payments with **Stripe Checkout in test mode**:

### 1. Create a Checkout Session instead of the mock

In `server/src/lib/payment.js`, replace `confirmPayment` with `createCheckoutSession(order)`:

- Build `line_items` from the order's **price snapshots**, never from the client: for each item, `price_data: { currency: "usd", unit_amount: item.unitPriceCents, product_data: { name: item.name } }` and `quantity: item.quantity`.
- `mode: "payment"`, `metadata: { orderId }` and `client_reference_id: orderId`, so the webhook knows which order was paid.
- A short expiry: `expires_at` = now + 30 minutes (Stripe's minimum), so reserved stock isn't held for long.
- `success_url: ${CLIENT_URL}/orders/{orderId}?placed=1` and `cancel_url: ${CLIENT_URL}/cart`.
- Return the session's `url`.

In `server/src/lib/orders.js`, `checkout()` should call `placeOrder()`, then `createCheckoutSession()`, and return `{ order, paymentUrl }`. It must **not** call `markOrderPaid()`; the webhook does that. In `client/src/app/checkout/CheckoutForm.js`, send the customer to `paymentUrl` (`window.location.href = paymentUrl`) instead of the order page.

### 2. Add a webhook route

New file `server/src/routes/webhooks.js` with `POST /api/webhooks/stripe`:

- Read the **raw** request body: `express.raw({ type: "application/json" })` on this route, and mount it in `server/src/app.js` **before** `app.use(express.json())`. The signature is computed over the exact bytes Stripe sent, and parsed JSON can't be checked.
- Verify the signature with `stripe.webhooks.constructEvent(rawBody, req.headers["stripe-signature"], STRIPE_WEBHOOK_SECRET)`. If it throws, answer `400` and change nothing.
- Answer `200` quickly once the event is handled; Stripe retries failed deliveries.

### 3. Handle the events

- `checkout.session.completed` (with `payment_status === "paid"`): call `markOrderPaid(session.metadata.orderId)`. It's already idempotent: it only changes orders that are still `PENDING_PAYMENT`, so a repeated delivery does nothing.
- `checkout.session.expired`: cancel the order and put its stock back, only if it's still `PENDING_PAYMENT`. Reuse the cancel function from the admin order flow (Step 8), which uses `restock()` from `lib/orders.js`.

### 4. Confirmation page while the webhook is on its way

Stripe redirects the customer to the success URL, and the webhook can arrive a few seconds later. On `client/src/app/orders/[id]/page.js`, when the order is still `PENDING_PAYMENT`, show "Processing your payment…" and refresh every few seconds (a small client component calling `router.refresh()`) until the status becomes `PAID`.

### Environment variables to add

| App | Variable | Example |
| --- | --- | --- |
| server | `STRIPE_SECRET_KEY` | `sk_test_...` from the Stripe dashboard (test mode) |
| server | `STRIPE_WEBHOOK_SECRET` | `whsec_...` printed by `stripe listen` (or from the dashboard's webhook endpoint) |
| server | `CLIENT_URL` | `http://localhost:3000`, for the success and cancel URLs |

Add each one to `server/.env.example` too.

### Files to change

| File | Change |
| --- | --- |
| `server/package.json` | Add the `stripe` package (a new dependency: needs approval under this project's rules) |
| `server/src/lib/payment.js` | `createCheckoutSession(order)` replaces the mock |
| `server/src/lib/orders.js` | `checkout()` returns `{ order, paymentUrl }`; add `cancelExpiredOrder(orderId)` |
| `server/src/routes/webhooks.js` | New: signature check + event handling |
| `server/src/app.js` | Mount the webhook route before `express.json()` |
| `client/src/app/checkout/CheckoutForm.js` | Redirect to `paymentUrl` |
| `client/src/app/orders/[id]/page.js` | "Processing…" state with auto-refresh |
| `server/.env.example` | The three new variables |

### Testing locally

1. Install the Stripe CLI and run `stripe login`.
2. `stripe listen --forward-to localhost:5050/api/webhooks/stripe`, then copy the printed `whsec_...` into `STRIPE_WEBHOOK_SECRET`.
3. Place an order in the storefront and pay with a Stripe test card:
   - `4242 4242 4242 4242`: payment succeeds
   - `4000 0000 0000 0002`: card declined
   - `4000 0025 0000 3155`: asks for 3D Secure authentication

   Use any future expiry date and any CVC.
4. Watch the order become `PAID` in My Orders and in the admin panel.
5. Expiry: leave a Checkout page open for 30 minutes, or expire the session early through the Stripe API, and check that the order is `CANCELLED` and its stock restored.

### Tests to add

- A webhook request with an invalid or missing signature is rejected with `400`, and no order changes.
- The same `checkout.session.completed` event delivered twice marks the order `PAID` only once (the second delivery changes nothing and still returns `200`).

## Orders are not a database transaction

`placeOrder()` in `server/src/lib/orders.js` takes stock item by item with an atomic conditional update (`stock >= quantity`), so two customers can never both buy the last pair. If an item is out of stock or saving the order fails, it gives back the stock already taken (`restock()`).

What this doesn't cover: if the **server process crashes** halfway through an order (after taking stock, before saving the order or giving it back), that stock stays taken. A real database transaction would undo it automatically. MongoDB only supports multi-document transactions on a **replica set**, which needs extra setup for a local install (MongoDB Atlas clusters are replica sets out of the box). To switch:

1. Run MongoDB as a replica set (or use Atlas).
2. Wrap the body of `placeOrder()` in `mongoose.connection.transaction(async (session) => { ... })`, pass `{ session }` to every query, and delete the manual `restock()` call.

## Cart (to do)

The cart lives in the browser's `localStorage` and keeps a copy of each product's name, price and stock from when it was added. Checkout ignores those copies and re-reads prices and stock from the database, so this is only about what the cart page *shows*:

- **Refresh cart data.** If an admin changes a price or stock, or deactivates a product, the cart page keeps showing the old values until checkout. Add an endpoint that returns current price, stock and availability for a list of product ids, call it when the cart page opens, and tell the customer what changed.
- **Sync across tabs and devices.** A cart change in one tab shows in another only after a reload (listen for the `storage` event), and the cart isn't saved to the customer's account.

## Security hardening (to do)

Login works with bcrypt-hashed passwords and a signed, httpOnly, SameSite=Lax session cookie. These production-grade extras are not built yet:

- **Login rate limiting.** Nothing stops a script from trying thousands of passwords against one account. Add a per-IP and per-email attempt limit (for example 5 tries per 15 minutes) on `POST /api/auth/login` and `POST /api/auth/register`.
- **Revoking sessions.** Sessions are stateless: the signed cookie holds the user id and an expiry date, and nothing is stored on the server. Logging out clears the cookie in that browser only; a stolen cookie keeps working until it expires (7 days). To support "log out everywhere" or forced logout, store sessions in a `sessions` collection and check them on each request, or add a `sessionVersion` field to users that is part of the signed cookie.
- **Password reset and email verification.** Both need an email-sending service.
- **CSRF tokens.** The API relies on `SameSite=Lax` cookies and JSON-only request bodies, which block normal cross-site form posts. A CSRF token would add defense in depth.
- **Equal response time for unknown emails.** Login skips the bcrypt check when the email doesn't exist, so it answers slightly faster for unknown emails. Comparing against a dummy hash would hide that difference.
