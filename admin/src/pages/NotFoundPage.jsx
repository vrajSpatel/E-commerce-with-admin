import { Link } from "react-router";

// Catch-all for admin URLs that don't match any route.
export default function NotFoundPage() {
  return (
    <div className="py-12 text-center">
      <p className="text-sm font-medium text-accent">404</p>
      <h1 className="mt-1 text-2xl font-semibold tracking-tight">Page not found</h1>
      <Link to="/" className="mt-4 inline-block text-sm font-medium text-accent hover:text-accent-dark">
        Back to the dashboard
      </Link>
    </div>
  );
}
