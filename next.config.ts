import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination:
          "https://portfolio-backend-three-sooty.vercel.app/api/v1/:path*",
      },
    ];
  },
};

export default nextConfig;
