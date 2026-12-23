import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import path from "node:path";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const dev = process.env.NODE_ENV !== "production";

/**
 * Where a page may load things from: this site, plus Google Fonts. Next's own
 * start-up scripts are inline, so scripts keep 'unsafe-inline'; the rest
 * still stops plugins, <base> tricks, forms posting elsewhere, and other
 * sites framing the app (click-jacking).
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  "media-src 'self' data: blob:",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  serverExternalPackages: ["@libsql/client", "libsql"],
  // Behind Caddy (docker-compose.yml) the proxy compresses pages, which frees about 13% of the
  // app's CPU for rendering. Run on its own (npm start, start.mjs), Next compresses them itself.
  compress: process.env.NEXT_COMPRESS !== "off",
  poweredByHeader: false,
  webpack(config) {
    config.module.rules.push({ test: /react-dom-client\.(production|development)\.js$/, loader: path.resolve("patches/react-hydration-replay.cjs") });
    return config;
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default withNextIntl(nextConfig);
