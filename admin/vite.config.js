import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  // The admin app lives under /admin, e.g. http://localhost:5173/admin/
  base: "/admin/",
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // Development only: forward /api calls to the Express API, so the
    // browser sees one origin (cookies work, no CORS needed).
    proxy: {
      "/api": "http://localhost:5050",
    },
  },
});
