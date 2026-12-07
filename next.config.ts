import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Static HTML export — works on Vercel, cPanel/Apache, and any static host.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Keep the turbopack workspace rooted at this project (nested monorepo/git layouts).
  turbopack: {
    root: projectRoot,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
