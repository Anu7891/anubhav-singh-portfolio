import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // Always compile from scratch: on Vercel a restored cache once shipped a new page with the old stylesheet.
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
