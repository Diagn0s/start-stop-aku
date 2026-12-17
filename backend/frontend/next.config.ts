import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Note: running behind IIS + iisnode requires experimental.trustHostHeader,
  // but Next's config schema silently strips that key as "unrecognized" before
  // it reaches the build output — see prepare-iis.js, which patches it directly
  // into the built server.js instead.
};

export default nextConfig;
