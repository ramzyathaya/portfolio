import type { NextConfig } from "next";

// GitHub Pages serves this repository from /portfolio, so the deploy workflow sets
// NEXT_PUBLIC_BASE_PATH. Leave it empty for local work, Vercel or a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  agentRules: false,
  turbopack: { root: __dirname },
};

export default config;
