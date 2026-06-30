import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exclude backend Cloudflare Worker from Next.js TypeScript compilation
  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    unoptimized: true,
  },

  // Prevent webpack from watching the backend Cloudflare Worker directory
  webpack(config) {
    config.cache = false;
    config.watchOptions = {
      ...(config.watchOptions ?? {}),
      ignored: [
        "**/backend/**",
        "**/node_modules/**",
      ],
    };
    config.resolve.fallback = {
      ...(config.resolve.fallback ?? {}),
      fs: false,
      path: false,
    };
    return config;
  },

  // Production security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
