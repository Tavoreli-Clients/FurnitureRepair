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
