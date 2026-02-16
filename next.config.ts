// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  async headers() {
    return [
      // Site-wide security headers (no fancy regex)
      {
        source: "/:path*",
        headers: [
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=()" },
        ],
      },
      // Cache policy for Next data JSON (simple param pattern)
      {
        source: "/_next/data/:buildId/:path*.json",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },

  async rewrites() {
    // Leave empty unless you need a simple, param-based rewrite
    return [];
  },

  async redirects() {
    // Leave empty unless you need redirects
    return [];
  },
};

export default nextConfig;