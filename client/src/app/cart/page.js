import CartView from "./CartView";

export const metadata = { title: "Your cart" };

// The cart lives in the browser (localStorage), so the server can't render
// its contents. This server page only sets the title; CartView does the rest.
export default function CartPage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Your cart</h1>
      <CartView />
    </main>
  );
}
