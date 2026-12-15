import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  transpilePackages: ["three"],
  reactStrictMode: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
