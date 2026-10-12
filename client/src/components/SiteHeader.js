import Link from "next/link";
import { getCurrentUser } from "@/lib/api";
import LogoutButton from "./LogoutButton";
import CartLink from "./CartLink";

// Server component: asks the API who is logged in before sending the HTML,
// so the header is already correct on first paint (no flicker).
export default async function SiteHeader() {
  const user = await getCurrentUser();
  const firstName = user?.name.split(" ")[0];

  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Sole Supply
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link href="/products" className="font-medium text-zinc-700 hover:text-zinc-900">
            Shop
          </Link>
          <CartLink />
          {user ? (
            <>
              <Link href="/orders" className="font-medium text-zinc-700 hover:text-zinc-900">
                My orders
              </Link>
              <span className="hidden text-zinc-600 sm:inline">Hi, {firstName}</span>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/login" className="font-medium text-zinc-700 hover:text-zinc-900">
                Log in
              </Link>
              <Link
                href="/register"
                className="rounded-md bg-accent px-3 py-1.5 font-medium text-white hover:bg-accent-dark"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
