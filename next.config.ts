import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* This app is a fully dynamic, session-gated dashboard — every route
   * depends on cookies() or live mock data, so static/cache prerendering
   * buys nothing and only adds Suspense-boundary ceremony. */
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
