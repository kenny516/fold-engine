import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import type { Pattern } from "../pattern.js";
import type { Report } from "../validate.js";
import { toSvg } from "./svg.js";
import { toDxf } from "./dxf.js";

const here = dirname(fileURLToPath(import.meta.url));

/** three.js version the module viewer loads from jsDelivr when no inlined bundle is available. */
export const THREE_VERSION = "0.188.0";

/** The viewer: inlined (dist/viewer.js, works offline) when the build has it, otherwise the readable module build that loads three.js from jsDelivr. */
export function viewerTags(viewerModule?: string, name: "viewer" | "card-viewer" = "viewer"): string {
  if (viewerModule) return moduleTags(viewerModule);
  for (const p of [join(here, `${name}.js`), join(here, `../${name}.js`), join(here, `../../dist/${name}.js`)]) {
    if (existsSync(p)) return `<script>${readFileSync(p, "utf8").replace(/<\/script/gi, "<\\/script")}</script>`;
  }
  for (const p of [join(here, `${name}.esm.js`), join(here, `../server/${name}.esm.js`), join(here, `../../server/${name}.esm.js`)]) {
    if (existsSync(p)) return moduleTags(readFileSync(p, "utf8"));
  }
  throw new Error("The 3D viewer is missing. Run `npm run build` first.");
}

function moduleTags(code: string): string {
  const cdn = `https://cdn.jsdelivr.net/npm/three@${THREE_VERSION}`;
  const map = { imports: { three: `${cdn}/build/three.module.js`, "three/examples/jsm/": `${cdn}/examples/jsm/` } };
  return `<script type="importmap">${JSON.stringify(map)}</script>\n<script type="module">${code.replace(/<\/script/gi, "<\\/script")}</script>`;
}

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const safeJson = (v: unknown) => JSON.stringify(v).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");

export function slugify(s: string) {
  return s.replace(/×/g, "x").toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 60) || "pattern";
}

export function toPreviewHtml(p: Pattern, report: Report, opts: { viewerModule?: string } = {}): string {
  const piece = report.measurements.pieces[0];
  const inside = p.view?.caption ?? (piece ? `Inside ${piece.inside.map((v) => Math.round(v)).join(" × ")} mm` : "");
  const sub = [inside, `${p.material.thickness} mm ${p.material.finish} board`, `${p.panels.length} panels`, p.pieces.length > 1 ? `${p.pieces.length} pieces` : ""].filter(Boolean).join("  ·  ");
  const payload = { pattern: p, report, svg: toSvg(p, { profile: "print" }), dxf: toDxf(p), slug: slugify(p.name) };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.name)}</title>
<style>
:root { --ink: #1c1a17; --muted: #7a736a; --line: rgba(28,26,23,.10); --card: rgba(255,253,250,.82); --ok: #2f7d4f; --bad: #b4322a; --warn: #a86a12; }
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; overflow: hidden; }
body { font-family: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: var(--ink);
  background: radial-gradient(120% 90% at 50% 30%, #fbf9f5 0%, #f1ece4 55%, #e7e0d5 100%); -webkit-font-smoothing: antialiased; font-feature-settings: "tnum" 1, "cv11" 1; }
#stage { position: fixed; inset: 0; }
#stage canvas { display: block; outline: none; }
header { position: fixed; top: 32px; left: 40px; pointer-events: none; max-width: 52vw; }
.eyebrow { font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--muted); font-weight: 600; }
h1 { margin: 10px 0 8px; font-size: 30px; line-height: 1.1; letter-spacing: -.025em; font-weight: 650; }
.sub { font-size: 13.5px; color: var(--muted); white-space: pre; }
.top-right { position: fixed; top: 30px; right: 36px; display: flex; gap: 10px; align-items: flex-start; }
button { font: inherit; color: inherit; cursor: pointer; }
.pill { display: inline-flex; align-items: center; gap: 9px; height: 36px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--line);
  background: var(--card); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); font-size: 13px; font-weight: 550; box-shadow: 0 1px 2px rgba(0,0,0,.04); }
.pill:hover { background: #fff; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--ok); box-shadow: 0 0 0 3px rgba(47,125,79,.15); }
#badge.bad .dot { background: var(--bad); box-shadow: 0 0 0 3px rgba(180,50,42,.15); }
#checks-pop { position: fixed; top: 76px; right: 36px; width: 380px; max-height: 60vh; overflow: auto; padding: 8px 6px; border-radius: 16px; border: 1px solid var(--line);
  background: rgba(255,253,250,.94); backdrop-filter: blur(16px); box-shadow: 0 18px 50px -20px rgba(40,30,20,.35); opacity: 0; transform: translateY(-6px); pointer-events: none; transition: .18s ease; }
body.show-checks #checks-pop { opacity: 1; transform: none; pointer-events: auto; }
#checks { list-style: none; margin: 0; padding: 0; }
#checks li { display: grid; grid-template-columns: 22px 1fr; gap: 2px 6px; padding: 8px 12px; font-size: 13px; border-radius: 10px; }
#checks li .mark { grid-row: span 2; font-size: 12px; line-height: 19px; color: var(--ok); font-weight: 700; }
#checks li.fail .mark { color: var(--bad); } #checks li.warn .mark { color: var(--warn); }
#checks li .cn { font-weight: 550; } #checks li .cd { color: var(--muted); font-size: 12px; }
.dock { position: fixed; left: 50%; bottom: 30px; transform: translateX(-50%); width: min(720px, calc(100vw - 48px)); display: grid; grid-template-columns: 44px 1fr auto; gap: 18px; align-items: center;
  padding: 14px 16px 14px 14px; border-radius: 22px; border: 1px solid var(--line); background: var(--card); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 20px 60px -28px rgba(40,30,20,.45); }
#play { width: 44px; height: 44px; border-radius: 50%; border: 0; background: var(--ink); color: #fff; display: grid; place-items: center; transition: transform .12s; }
#play:active { transform: scale(.95); }
#play svg { width: 16px; height: 16px; } #play .i-pause { display: none; } #play.on .i-play { display: none; } #play.on .i-pause { display: block; }
.meta { display: flex; align-items: baseline; gap: 10px; margin: 0 0 9px; min-width: 0; }
#step-count { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); font-weight: 650; flex: none; }
#step-label { font-size: 14.5px; font-weight: 550; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.track { position: relative; height: 18px; }
#ticks span { position: absolute; top: 7px; width: 1px; height: 4px; background: rgba(28,26,23,.22); }
#scrub { -webkit-appearance: none; appearance: none; position: absolute; inset: 0; width: 100%; margin: 0; background: transparent; --p: 0%; }
#scrub::-webkit-slider-runnable-track { height: 4px; border-radius: 4px; background: linear-gradient(90deg, var(--ink) var(--p), rgba(28,26,23,.12) var(--p)); }
#scrub::-moz-range-track { height: 4px; border-radius: 4px; background: rgba(28,26,23,.12); }
#scrub::-moz-range-progress { height: 4px; border-radius: 4px; background: var(--ink); }
#scrub::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; margin-top: -6px; border-radius: 50%; background: #fff; border: 1.5px solid var(--ink); box-shadow: 0 1px 4px rgba(0,0,0,.18); }
#scrub::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: #fff; border: 1.5px solid var(--ink); }
.seg { display: flex; gap: 4px; padding: 3px; border-radius: 12px; background: rgba(28,26,23,.06); }
.seg button { border: 0; background: transparent; padding: 7px 11px; border-radius: 9px; font-size: 12.5px; font-weight: 550; color: var(--muted); }
.seg button:hover { background: #fff; color: var(--ink); }
#dieline { position: fixed; top: 0; right: 0; bottom: 0; width: min(640px, 92vw); background: #fffdfa; border-left: 1px solid var(--line); box-shadow: -30px 0 80px -40px rgba(40,30,20,.4);
  transform: translateX(102%); transition: transform .28s cubic-bezier(.2,.8,.2,1); display: flex; flex-direction: column; }
body.show-dieline #dieline { transform: none; }
.dl-head { display: flex; align-items: center; justify-content: space-between; padding: 26px 28px 12px; }
.dl-head h2 { margin: 0; font-size: 18px; letter-spacing: -.01em; font-weight: 650; }
.dl-head p { margin: 4px 0 0; color: var(--muted); font-size: 12.5px; }
#dieline-close { border: 0; background: rgba(28,26,23,.06); width: 32px; height: 32px; border-radius: 50%; font-size: 16px; }
#dieline-art { flex: 1; min-height: 0; padding: 8px 28px; display: flex; align-items: center; justify-content: center; overflow: auto; }
#dieline-art svg { width: 100%; height: auto; max-height: 100%; }
.dl-foot { display: flex; gap: 10px; padding: 16px 28px 28px; border-top: 1px solid var(--line); }
.dl-foot button { flex: 1; height: 42px; border-radius: 12px; border: 1px solid var(--line); background: #fff; font-weight: 600; font-size: 13.5px; }
.dl-foot button.primary { background: var(--ink); color: #fff; border-color: var(--ink); }
.hint { position: fixed; left: 40px; bottom: 40px; font-size: 12px; color: var(--muted); }
.hint .steps-only, body.mode-steps .hint .play-only { display: none; } body.mode-steps .hint .steps-only { display: inline; }
.mode { background: var(--card); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border: 1px solid var(--line); border-radius: 999px; padding: 3px; height: 36px; }
.mode button { border-radius: 999px; padding: 0 13px; height: 28px; }
.mode button.on { background: var(--ink); color: #fff; }
.mode button.on:hover { background: var(--ink); color: #fff; }
body.mode-steps .dock { display: none; }
#guide { display: none; position: fixed; left: 50%; bottom: 30px; transform: translateX(-50%); width: min(560px, calc(100vw - 32px)); padding: 18px 20px 16px; border-radius: 22px;
  border: 1px solid var(--line); background: var(--card); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 20px 60px -28px rgba(40,30,20,.45); }
body.mode-steps #guide { display: block; }
.g-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
#g-count { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); font-weight: 650; }
#g-replay { border: 0; background: transparent; color: var(--muted); font-size: 12.5px; font-weight: 550; padding: 4px 2px; }
#g-replay:hover { color: var(--ink); }
#g-title { margin: 8px 0 6px; font-size: 19px; line-height: 1.25; letter-spacing: -.015em; font-weight: 650; }
#g-actions { margin: 0; padding: 0; list-style: none; font-size: 14px; line-height: 1.5; color: #3d3833; min-height: 42px; }
#g-actions li + li { margin-top: 3px; } #g-actions:empty { min-height: 0; }
.g-foot { display: flex; align-items: center; gap: 14px; margin-top: 14px; }
#g-dots { flex: 1; display: flex; gap: 4px; min-width: 0; }
#g-dots button { flex: 1; height: 18px; border: 0; padding: 0; background: transparent; position: relative; min-width: 6px; }
#g-dots button::after { content: ""; position: absolute; left: 0; right: 0; top: 7px; height: 4px; border-radius: 4px; background: rgba(28,26,23,.12); transition: background .2s; }
#g-dots button.done::after { background: rgba(28,26,23,.55); }
#g-dots button.now::after { background: #1a94cf; }
.g-nav { display: flex; gap: 8px; flex: none; }
.g-nav button { height: 38px; border-radius: 12px; border: 1px solid var(--line); background: #fff; font-weight: 600; font-size: 13.5px; padding: 0 16px; }
.g-nav button:disabled { opacity: .4; cursor: default; }
#g-next { background: var(--ink); color: #fff; border-color: var(--ink); min-width: 84px; }
@media (max-width: 700px) { header { left: 20px; top: 20px; max-width: 70vw; } h1 { font-size: 22px; } .top-right { right: 16px; top: 18px; } .hint { display: none; } .sub { white-space: normal; }
  #guide { bottom: 12px; padding: 14px 16px 12px; border-radius: 18px; } #g-title { font-size: 17px; } #g-actions { font-size: 13.5px; } }
@media (max-width: 560px) { .top-right { left: 16px; right: 16px; top: 112px; gap: 6px; justify-content: space-between; }
  .pill, .mode button { font-size: 12.5px; white-space: nowrap; } .pill { padding: 0 12px; } .mode button { padding: 0 10px; }
  #badge-text { display: none; } #badge::after { content: "Checks"; } }
</style>
</head>
<body>
<div id="stage"></div>
<header>
  <div class="eyebrow">Fold engine · ${esc(p.template ?? "custom pattern")}</div>
  <h1>${esc(p.name)}</h1>
  <div class="sub">${esc(sub)}</div>
</header>
<div class="top-right">
  <div class="seg mode" role="group" aria-label="View"><button id="mode-play" class="on" aria-pressed="true">Animation</button><button id="mode-steps" aria-pressed="false">Step by step</button></div>
  <button id="badge" class="pill"><span class="dot"></span><span id="badge-text"></span></button>
  <button id="dieline-btn" class="pill">Dieline</button>
</div>
<div id="checks-pop"><ul id="checks"></ul></div>
<div class="dock">
  <button id="play" aria-label="Play"><svg class="i-play" viewBox="0 0 16 16"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg><svg class="i-pause" viewBox="0 0 16 16"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/></svg></button>
  <div><div class="meta"><span id="step-count"></span><span id="step-label"></span></div><div class="track"><div id="ticks"></div><input id="scrub" type="range" min="0" step="0.001" value="0"></div></div>
  <div class="seg"><button id="to-flat">Flat</button><button id="to-folded">Folded</button></div>
</div>
<div id="guide" aria-live="polite">
  <div class="g-top"><span id="g-count"></span><button id="g-replay">Replay step</button></div>
  <div id="g-title"></div>
  <ul id="g-actions"></ul>
  <div class="g-foot"><div id="g-dots"></div><div class="g-nav"><button id="g-prev">Back</button><button id="g-next">Next</button></div></div>
</div>
<div class="hint"><span class="play-only">Drag to orbit · scroll to zoom · space to play</span><span class="steps-only">Drag to orbit · ← → to change step</span></div>
<aside id="dieline">
  <div class="dl-head"><div><h2>Dieline</h2><p>${esc(`${report.measurements.sheet.width} × ${report.measurements.sheet.height} mm · cut ${Math.round(report.measurements.cutLength)} mm · fold ${Math.round(report.measurements.creaseLength)} mm`)}</p></div><button id="dieline-close" aria-label="Close">✕</button></div>
  <div id="dieline-art"></div>
  <div class="dl-foot"><button id="dl-svg" class="primary">Download SVG</button><button id="dl-dxf">Download DXF</button></div>
</aside>
<script>window.__FOLD__ = ${safeJson(payload)};</script>
${viewerTags(opts.viewerModule)}
</body>
</html>`;
}
