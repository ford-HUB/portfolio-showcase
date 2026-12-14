import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_DEVELOPMENT_ORIGIN: process.env.NEXT_DEVELOPMENT_ORIGIN ?? "",
    NEXT_PRODUCTION_ORIGIN: process.env.NEXT_PRODUCTION_ORIGIN ?? "",
  },
};

export default nextConfig;
