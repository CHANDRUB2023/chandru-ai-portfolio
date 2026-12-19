import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.loca.lt", "localhost", "127.0.0.1"],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 412, 640, 768, 1024, 1440],
    minimumCacheTTL: 31536000,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
