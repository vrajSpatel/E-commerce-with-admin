import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../lib/api.js";

// Shares the logged-in admin with every component, without passing props
// down through each level.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, ask the API who is logged in. The browser sends the
  // session cookie automatically. A logged-in customer counts as "nobody" here.
  useEffect(() => {
    apiRequest("/api/auth/me")
      .then((data) => setUser(data.user?.role === "ADMIN" ? data.user : null))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function login(email, password) {
    const data = await apiRequest("/api/auth/login", { method: "POST", body: { email, password } });

    // This check is only for a helpful message. The real protection is
    // requireAdmin on the server, which rejects customers on every admin route.
    if (data.user.role !== "ADMIN") {
      await apiRequest("/api/auth/logout", { method: "POST" });
      throw new Error("This account doesn't have admin access.");
    }
    setUser(data.user);
  }

  async function logout() {
    await apiRequest("/api/auth/logout", { method: "POST" });
    setUser(null);
  }

  return <AuthContext value={{ user, loading, login, logout }}>{children}</AuthContext>;
}

export function useAuth() {
  return useContext(AuthContext);
}
