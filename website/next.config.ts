import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Note: running behind IIS + iisnode requires experimental.trustHostHeader,
  // but Next's config schema silently strips that key as "unrecognized" before
  // it reaches the build output — see prepare-iis.js, which patches it directly
  // into the built server.js instead.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "api.startstopaku.com.tr",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "5246",
      },
    ],
  },
};

export default nextConfig;
