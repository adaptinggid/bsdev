// Copies MapLibre's web worker into /public so the map never depends on bundler-specific worker handling.
// Runs automatically on install, dev and build. The copied file is generated, so it is git-ignored.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";

const src = "node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs";
if (!existsSync(src)) {
  console.warn("[maplibre] worker file not found; skipping (run npm install first)");
} else {
  mkdirSync("public", { recursive: true });
  copyFileSync(src, "public/maplibre-gl-worker.mjs");
  console.log("[maplibre] worker copied to public/maplibre-gl-worker.mjs");
}
