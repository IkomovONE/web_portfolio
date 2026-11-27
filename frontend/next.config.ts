import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // The dev server blocks requests for dev-only assets (/_next/hmr) from
  // hostnames it was not started on, so the page would not hydrate when
  // opened through the OpenTunnel host. Entries are bare hostnames - no
  // scheme, no port. The wildcard covers every route on this tunnel client.
  allowedDevOrigins: ["*.kkurr56hgi57.opentunnel.xyz"],
  experimental: {
    agentUpgrade: "security",
    serverActions: {
      allowedOrigins: ["*.kkurr56hgi57.opentunnel.xyz"],
      // Two initial blog pictures can each be up to 8 MB.
      bodySizeLimit: "20mb",
    },
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Strict-Transport-Security", value: "max-age=31536000" },
    ];
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/admin/:path*",
        headers: [{ key: "Cache-Control", value: "private, no-store, max-age=0" }],
      },
      {
        source: "/login",
        headers: [{ key: "Cache-Control", value: "private, no-store, max-age=0" }],
      },
    ];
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
