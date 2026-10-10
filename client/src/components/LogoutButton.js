"use client";

import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/browser-api";

// A client component because it needs a click handler.
export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await apiRequest("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh(); // re-render server components (the header) without the cookie
  }

  return (
    <button onClick={handleLogout} className="font-medium text-zinc-700 hover:text-zinc-900">
      Log out
    </button>
  );
}
