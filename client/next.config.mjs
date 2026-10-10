const API_URL = process.env.API_URL || "http://localhost:5050";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't let `next dev` write an AGENTS.md file for AI coding tools.
  agentRules: false,

  // Browser code calls /api/... on this site, and Next.js forwards the
  // request to the Express API. To the browser everything is one origin,
  // so cookies just work and no CORS setup is needed.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_URL}/api/:path*` }];
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
