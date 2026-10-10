import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/api";
import { safeRedirectPath } from "@/lib/safe-redirect";
import LoginForm from "./LoginForm";

export const metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }) {
  const { next } = await searchParams;
  const redirectTo = safeRedirectPath(next);

  // Already logged in? Skip the form.
  if (await getCurrentUser()) redirect(redirectTo);

  return (
    <main className="mx-auto w-full max-w-sm flex-1 px-4 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">Log in</h1>
      <LoginForm redirectTo={redirectTo} />
      <p className="mt-6 text-sm text-zinc-600">
        New to Sole Supply?{" "}
        <Link
          href={`/register?next=${encodeURIComponent(redirectTo)}`}
          className="font-medium text-accent hover:text-accent-dark"
        >
          Create an account
        </Link>
      </p>
    </main>
  );
}
