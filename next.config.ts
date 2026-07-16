import type { NextConfig } from "next";

/**
 * Fully static, client-only application.
 * `output: "export"` produces a static site that deploys as-is to
 * Cloudflare Pages (no server runtime required). All logic — AI calls,
 * chat history, and P2P data — runs in the browser on the user's device.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
