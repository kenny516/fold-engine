import { build } from "esbuild";
import { copyFileSync, mkdirSync, chmodSync } from "node:fs";

// 3D viewer, inlined into every preview page
await build({ entryPoints: ["viewer/main.ts"], bundle: true, minify: true, format: "iife", target: "es2020", outfile: "dist/viewer.js", legalComments: "none" });

// Self-contained MCP server and CLI for the Claude Code plugin (no npm install needed)
mkdirSync("bin", { recursive: true });
for (const [entry, out] of [["src/mcp.ts", "bin/fold-engine-mcp.mjs"], ["src/cli.ts", "bin/fold-engine.mjs"]]) {
  await build({
    entryPoints: [entry], bundle: true, platform: "node", format: "esm", target: "node20", outfile: out, minify: true, legalComments: "none",
    banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" },
  });
  chmodSync(out, 0o755);
}
copyFileSync("dist/viewer.js", "bin/viewer.js");
console.log("built dist/viewer.js, bin/fold-engine-mcp.mjs, bin/fold-engine.mjs");
