import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "powerevlk.noyeq.com" }],
        destination: "https://noyeq.com/powerevlk/:path*",
        permanent: true,
      },
      {
        source: "/evmaplk/:path*",
        destination: "/powerevlk/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/powerevlk",
        destination: "https://powerevlk.vercel.app/powerevlk",
      },
      {
        source: "/powerevlk/:path*",
        destination: "https://powerevlk.vercel.app/powerevlk/:path*",
      },
    ];
  },
};

export default nextConfig;
