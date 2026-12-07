import type { NextConfig } from "next";
import redirectsJson from "./content/seo/redirects.json";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Permanent (301) redirects, edited in content/seo/redirects.json.
  async redirects() {
    return redirectsJson.redirects.map((r) => ({ source: r.from, destination: r.to, statusCode: 301 as const }));
  },
  // Photos, clips and the hero film keep their file names when replaced, so cache
  // them for 30 days (not "immutable") and let browsers refresh in the background.
  async headers() {
    return [
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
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
