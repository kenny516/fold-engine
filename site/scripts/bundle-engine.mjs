// Bundles the engine source (../src, TypeScript with .js import paths) into one ES module for the site.
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const site = join(dirname(fileURLToPath(import.meta.url)), "..");
await build({
  entryPoints: [join(site, "lib/engine-src.ts")],
  outfile: join(site, "lib/engine.bundle.js"),
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  nodePaths: [join(site, "node_modules")],
  legalComments: "none",
  logLevel: "warning",
});
console.log("engine bundled: lib/engine.bundle.js");
