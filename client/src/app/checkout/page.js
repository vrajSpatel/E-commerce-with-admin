import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/api";
import CheckoutForm from "./CheckoutForm";

export const metadata = { title: "Checkout" };

// Only logged-in customers can check out. Guests are sent to log in and
// come back here afterwards (?next=/checkout).
export default async function CheckoutPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/checkout");

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Checkout</h1>
      <CheckoutForm defaultName={user.name} />
    </main>
  );
}
