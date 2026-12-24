import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered at build time, so the cache is read straight from the build output.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
