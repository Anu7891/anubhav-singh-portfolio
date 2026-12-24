import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The Hira Rush game is a static build in public/games/hira-rush/ that uses relative paths.
  async redirects() {
    return [
      { source: "/games/hira-rush", destination: "/games/hira-rush/index.html", permanent: false },
      { source: "/games/hira-rush/", destination: "/games/hira-rush/index.html", permanent: false },
    ];
  },
  experimental: {
    // Always compile from scratch: on Vercel a restored cache once shipped a new page with the old stylesheet.
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
