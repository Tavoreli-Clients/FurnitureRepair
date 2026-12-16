import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page on this site is built ahead of time (SSG). Serving those pre-built pages
// from Workers Static Assets means the Worker no longer re-renders a page on each visit,
// which is what pushed it past Cloudflare's CPU limit (error 1102 / 500s).
// Content changes still go live on the next deploy, because the cache is rebuilt each build.
const config = defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});

// `npm run build` runs the OpenNext build (what Cloudflare's "npm run build" step needs);
// OpenNext itself then runs the plain Next.js build through this command.
export default { ...config, buildCommand: "npm run build:next" };
