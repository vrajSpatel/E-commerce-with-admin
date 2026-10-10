// Placeholder home page. The real storefront replaces it in Step 4.
// This is a server component: it runs on the Next.js server, so it can call
// the API directly and send finished HTML to the browser.
const API_URL = process.env.API_URL || "http://localhost:5050";

async function getHealth() {
  try {
    const res = await fetch(`${API_URL}/api/health`, { cache: "no-store" });
    return await res.json();
  } catch {
    return { status: "error" };
  }
}

export default async function Home() {
  const health = await getHealth();
  const connected = health.status === "ok";

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-4 px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Sole Supply</h1>
      <p className="text-zinc-600">Setup complete. The storefront arrives in a later step.</p>
      <p className={connected ? "font-medium text-accent" : "font-medium text-red-600"}>
        {connected
          ? `API connected to database "${health.database}"`
          : "Can't reach the API. Is the server running?"}
      </p>
    </main>
  );
}
