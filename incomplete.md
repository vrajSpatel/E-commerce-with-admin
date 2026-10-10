# What's not finished yet

A running list of known gaps, so nothing is hidden. The payment gateway section is added with checkout.

## Security hardening (to do)

Login works with bcrypt-hashed passwords and a signed, httpOnly, SameSite=Lax session cookie. These production-grade extras are not built yet:

- **Login rate limiting.** Nothing stops a script from trying thousands of passwords against one account. Add a per-IP and per-email attempt limit (for example 5 tries per 15 minutes) on `POST /api/auth/login` and `POST /api/auth/register`.
- **Revoking sessions.** Sessions are stateless: the signed cookie holds the user id and an expiry date, and nothing is stored on the server. Logging out clears the cookie in that browser only; a stolen cookie keeps working until it expires (7 days). To support "log out everywhere" or forced logout, store sessions in a `sessions` collection and check them on each request, or add a `sessionVersion` field to users that is part of the signed cookie.
- **Password reset and email verification.** Both need an email-sending service.
- **CSRF tokens.** The API relies on `SameSite=Lax` cookies and JSON-only request bodies, which block normal cross-site form posts. A CSRF token would add defense in depth.
- **Equal response time for unknown emails.** Login skips the bcrypt check when the email doesn't exist, so it answers slightly faster for unknown emails. Comparing against a dummy hash would hide that difference.
