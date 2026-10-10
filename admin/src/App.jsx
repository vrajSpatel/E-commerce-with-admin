import { Routes, Route } from "react-router";
import SetupStatus from "./pages/SetupStatus.jsx";

// Maps URLs to pages. More routes (products, orders, dashboard) come later.
export default function App() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-3 font-semibold">Sole Supply Admin</div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Routes>
          <Route path="/" element={<SetupStatus />} />
        </Routes>
      </main>
    </div>
  );
}
