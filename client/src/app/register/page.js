import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/api";
import { safeRedirectPath } from "@/lib/safe-redirect";
import RegisterForm from "./RegisterForm";

export const metadata = { title: "Create an account" };

export default async function RegisterPage({ searchParams }) {
  const { next } = await searchParams;
  const redirectTo = safeRedirectPath(next);

  if (await getCurrentUser()) redirect(redirectTo);

  return (
    <main className="mx-auto w-full max-w-sm flex-1 px-4 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">Create an account</h1>
      <RegisterForm redirectTo={redirectTo} />
      <p className="mt-6 text-sm text-zinc-600">
        Already have an account?{" "}
        <Link
          href={`/login?next=${encodeURIComponent(redirectTo)}`}
          className="font-medium text-accent hover:text-accent-dark"
        >
          Log in
        </Link>
      </p>
    </main>
  );
}
