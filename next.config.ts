import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // Enables CSS/JS/image assets to load when previewing via code-server (/proxy/3001/)
  assetPrefix: isDev ? "/proxy/3001" : undefined,
  async rewrites() {
    if (!isDev) return [];
    return {
      beforeFiles: [
        {
          source: "/proxy/:port/_next/:path*",
          destination: "/_next/:path*",
        },
        {
          source: "/proxy/:port/images/:path*",
          destination: "/images/:path*",
        },
      ],
    };
  },
};

export default nextConfig;
