import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the whole site is plain HTML in out/, ready for any static host.
  output: "export",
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
