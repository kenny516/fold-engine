import { build } from "esbuild";
import { statSync, mkdirSync, rmSync } from "node:fs";

// 3D viewer inlined into preview pages by the npm package (works offline)
await build({ entryPoints: ["viewer/main.ts"], bundle: true, minify: true, format: "iife", target: "es2020", outfile: "dist/viewer.js", legalComments: "none" });

// Claude Code plugin: readable, dependency-free files that run with Node alone.
// The plugin's preview pages load three.js from jsDelivr instead of inlining it.
rmSync("server", { recursive: true, force: true });
mkdirSync("server", { recursive: true });
await build({
  entryPoints: ["viewer/main.ts"], bundle: true, minify: false, format: "esm", target: "es2020",
  outfile: "server/viewer.esm.js", external: ["three", "three/*"], legalComments: "inline",
  banner: { js: "// fold-engine 3D fold preview. Built from viewer/main.ts. three.js is loaded by the page's import map." },
});
await build({
  entryPoints: ["src/mcp.ts"], bundle: true, minify: false, platform: "node", format: "esm", target: "node20",
  outfile: "server/fold-engine-mcp.js", legalComments: "inline",
  banner: { js: "// fold-engine MCP server. Built from src/ (see src/mcp.ts); includes polygon-clipping (MIT) and earcut (ISC)." },
});
for (const f of ["server/viewer.esm.js", "server/fold-engine-mcp.js"]) {
  const kb = statSync(f).size / 1024;
  console.log(`${f} ${kb.toFixed(0)} KiB`);
  if (kb > 250) throw new Error(`${f} is over the 256 KiB plugin directory limit`);
}
