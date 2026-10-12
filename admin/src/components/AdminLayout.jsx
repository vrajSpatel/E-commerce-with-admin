import { NavLink, Outlet } from "react-router";
import { useAuth } from "../auth/AuthContext.jsx";

const navLinkClass = ({ isActive }) =>
  isActive ? "font-medium text-accent" : "text-zinc-600 hover:text-zinc-900";

// Header and navigation shared by every admin page. <Outlet /> is where the
// current page renders.
export default function AdminLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-6">
            <span className="font-semibold">Sole Supply Admin</span>
            <nav className="flex gap-4 text-sm">
              <NavLink to="/" end className={navLinkClass}>
                Dashboard
              </NavLink>
              <NavLink to="/products" className={navLinkClass}>
                Products
              </NavLink>
            </nav>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-zinc-600">{user.name}</span>
            <button onClick={logout} className="font-medium text-zinc-700 hover:text-zinc-900">
              Log out
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
