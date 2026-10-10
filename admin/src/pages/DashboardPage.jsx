import { useAuth } from "../auth/AuthContext.jsx";

// Placeholder: the charts and reports arrive in Step 9.
export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
      <p className="mt-2 text-zinc-600">
        Welcome back, {user.name}. Sales reports will appear here.
      </p>
    </div>
  );
}
