import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  webpack: (config, { dev }) => {
    // Prevents OneDrive file-sync rename ENOENT errors from breaking dev CSS/JS chunks
    if (dev) {
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
