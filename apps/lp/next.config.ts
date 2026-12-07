import type { NextConfig } from "next";

/**
 * Landing page estática:
 * - `output: "export"` gera HTML puro em ./out
 * - redirect p/ web app via <meta http-equiv="refresh"> (funciona pós-export)
 */
const transpilePackages = ["@kadashi/env"];

const nextConfig: NextConfig = {
  transpilePackages,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
