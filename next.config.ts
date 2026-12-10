import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The API routes read word packs from disk at runtime; make sure Vercel bundles them.
  outputFileTracingIncludes: {
    "/api/**/*": ["./src/data/packs/**/*"],
  },
};

export default nextConfig;
