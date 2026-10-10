import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../auth/AuthContext.jsx";

// Wraps every admin page. Sends visitors who aren't logged in as an admin to
// /login. This is for a good user experience only; the API checks the role
// again on every request.
export default function RequireAdmin() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p className="p-8 text-zinc-500">Loading…</p>;
  }

  if (!user) {
    // Remember where they were going, so login can send them back there.
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
