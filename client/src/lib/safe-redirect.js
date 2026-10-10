// Where to send the user after logging in, from ?next=/some/page.
// Only paths on this site are allowed. Otherwise a link like
// /login?next=https://evil.example could send users to a fake site
// right after they log in (an "open redirect").
export function safeRedirectPath(path) {
  const isLocalPath =
    typeof path === "string" &&
    path.startsWith("/") &&
    !path.startsWith("//") && // "//evil.example" means "https://evil.example"
    !path.startsWith("/\\"); // some browsers treat "/\" like "//"

  return isLocalPath ? path : "/";
}
