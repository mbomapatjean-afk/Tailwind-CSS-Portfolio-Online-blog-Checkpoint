import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [72, 75, 78],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
