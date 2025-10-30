/** @type {import("next").NextConfig} */
const isDev = process.env.NODE_ENV !== "production";

const nextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Permissions-Policy", value: "geolocation=(), microphone=()" },
          {
            key: "Content-Security-Policy",
            value: isDev
              ? [
                  "default-src 'self'",
                  "img-src 'self' data: blob:",
                  "style-src 'self' 'unsafe-inline'",
                  "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' blob:",
                  "connect-src 'self' ws: http://localhost:* http://127.0.0.1:*",
                  "font-src 'self' data:",
                ].join("; ")
              : "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; font-src 'self'",
          },
        ],
      },
    ];
  },
};

export default nextConfig;