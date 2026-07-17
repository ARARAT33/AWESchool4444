import type { NextConfig } from "next";

/**
 * Fully static, client-only application.
 * `output: "export"` produces a static site deployable to Cloudflare Pages.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
