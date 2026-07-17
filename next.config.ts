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
  reactStrictMode: false,
  turbopack: {
    root: "/workspace/e4de2411-07e2-422d-bedc-232f571c0299/sessions/agent_9217e6ca-325f-451a-89cb-3799d5cb4e1b",
  },
};

export default nextConfig;
