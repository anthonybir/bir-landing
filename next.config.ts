import type { NextConfig } from "next";

const contentSecurityPolicy = [
  "default-src 'self'",
  // The App Router includes inline hydration scripts in prerendered HTML.
  "script-src 'self' 'unsafe-inline'",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Next.js development tooling needs permissions the deployed site does not.
          ...(process.env.NODE_ENV === "development"
            ? []
            : [{ key: "Content-Security-Policy", value: contentSecurityPolicy }]),
        ],
      },
    ];
  },
};

export default nextConfig;
