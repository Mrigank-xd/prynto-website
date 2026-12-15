import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Stops Next.js from generating an AGENTS.md file in the project.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
