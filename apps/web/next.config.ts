import type { NextConfig } from "next";

// transpila os internal packages (fonte .ts) do monorepo
const transpilePackages = ["@kadashi/env"];

const nextConfig: NextConfig = {
  transpilePackages,
};

export default nextConfig;
