import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project so Turbopack doesn't pick up
  // stray package-lock.json files in parent directories.
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
