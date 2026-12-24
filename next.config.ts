import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "evmaplk.noyeq.com" }],
        destination: "https://noyeq.com/evmaplk/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/evmaplk",
        destination: "https://evmaplk.vercel.app/evmaplk",
      },
      {
        source: "/evmaplk/:path*",
        destination: "https://evmaplk.vercel.app/evmaplk/:path*",
      },
    ];
  },
};

export default nextConfig;
