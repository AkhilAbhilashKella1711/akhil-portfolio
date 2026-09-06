import type { NextConfig } from "next";

/**
 * Static export — the whole site builds to plain files in ./out, which is what
 * GitHub Pages (or any static host) serves. No server, no Node runtime.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
