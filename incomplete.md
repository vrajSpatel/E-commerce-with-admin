# What's not finished yet

A running list of known gaps, so nothing is hidden. The payment gateway section is added with checkout.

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
