import { useEffect, useState } from "react";

// Placeholder page: checks that the admin app can reach the API.
// Replaced by the dashboard in Step 9.
export default function SetupStatus() {
  const [health, setHealth] = useState(null);

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then(setHealth)
      .catch(() => setHealth({ status: "error" }));
  }, []);

  if (!health) {
    return <p className="text-zinc-500">Checking the API…</p>;
  }

  return health.status === "ok" ? (
    <p className="font-medium text-accent">API connected to database "{health.database}"</p>
  ) : (
    <p className="font-medium text-red-600">Can't reach the API. Is the server running?</p>
  );
}
