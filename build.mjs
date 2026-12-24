import { build } from "esbuild";
import { statSync, mkdirSync, rmSync, copyFileSync } from "node:fs";

// 3D viewer inlined into preview pages by the npm package (works offline)
await build({ entryPoints: ["viewer/main.ts"], bundle: true, minify: true, format: "iife", target: "es2020", outfile: "dist/viewer.js", legalComments: "none" });
await build({ entryPoints: ["viewer/card.ts"], bundle: true, minify: true, format: "iife", target: "es2020", outfile: "dist/card-viewer.js", legalComments: "none" });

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
  entryPoints: ["viewer/card.ts"], bundle: true, minify: false, format: "esm", target: "es2020",
  outfile: "server/card-viewer.esm.js", external: ["three", "three/*"], legalComments: "inline",
  banner: { js: "// fold-engine 3D pop-up card preview. Built from viewer/card.ts. three.js is loaded by the page's import map." },
});
await build({
  entryPoints: ["src/mcp.ts"], bundle: true, minify: false, platform: "node", format: "esm", target: "node20",
  outfile: "server/fold-engine-mcp.js", legalComments: "inline",
  banner: { js: "// fold-engine MCP server. Built from src/ (see src/mcp.ts); includes polygon-clipping (MIT) and earcut (ISC)." },
});
// Hosted MCP server and preview for Vercel (remote/): built from src/ and remote/src/
copyFileSync("server/viewer.esm.js", "remote/viewer-code.txt");
copyFileSync("server/card-viewer.esm.js", "remote/card-viewer-code.txt");
rmSync("remote/api", { recursive: true, force: true });
for (const name of ["mcp", "preview", "index"]) {
  await build({
    entryPoints: [`remote/src/api-${name}.ts`], bundle: true, minify: true, platform: "node", format: "esm", target: "node20",
    outfile: `remote/api/${name}.js`, loader: { ".txt": "text", ".md": "text" }, legalComments: "inline",
    banner: { js: "// fold-engine hosted server. Built from src/ and remote/src/ by `npm run build`." },
  });
}
rmSync("remote/viewer-code.txt");
rmSync("remote/card-viewer-code.txt");
// The Claude plugin (plugin/) ships no code: it connects to the hosted server. server/ is for local use,
// so its size is only reported.
for (const f of ["server/viewer.esm.js", "server/card-viewer.esm.js", "server/fold-engine-mcp.js"]) {
  const kb = statSync(f).size / 1024;
  console.log(`${f} ${kb.toFixed(0)} KiB`);
}
