import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The dev server blocks requests for dev-only assets (/_next/hmr) from
  // hostnames it was not started on, so the page would not hydrate when
  // opened through the OpenTunnel host. Entries are bare hostnames - no
  // scheme, no port. The wildcard covers every route on this tunnel client.
  allowedDevOrigins: ["*.kkurr56hgi57.opentunnel.xyz"],
  experimental: {
    agentUpgrade: "security",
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
