import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
      domains: ["via.placeholder.com"],
  },
  experimental: {
    middlewarePrefetch: 'strict',
  }
};

export default nextConfig;
