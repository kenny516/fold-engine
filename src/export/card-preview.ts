import type { Pattern } from "../pattern.js";
import type { Report } from "../validate.js";
import { toSvg } from "./svg.js";
import { toDxf } from "./dxf.js";
import { viewerTags, slugify, esc, safeJson } from "./preview.js";

/** Self-contained page that opens and closes a pop-up card in 3D, with its checks and dieline. */
export function toCardPreviewHtml(p: Pattern, report: Report, opts: { viewerModule?: string } = {}): string {
  const c = p.card!;
  const steps = c.spec.elements.filter((e) => e.type === "step").length, vf = c.spec.elements.length - steps;
  const what = [steps ? `${steps} cut-out block${steps > 1 ? "s" : ""}` : "", vf ? `${vf} V-fold${vf > 1 ? "s" : ""}` : ""].filter(Boolean).join(" and ");
  const sub = `${c.width} × ${c.depth} mm closed · ${what} · seen at ${c.display}°`;
  const payload = { pattern: p, report, svg: toSvg(p, { profile: "print" }), dxf: toDxf(p), slug: slugify(p.name) };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.name)}</title>
<style>
:root { --ink: #f2eee6; --muted: #a49c90; --line: rgba(242,238,230,.14); --paper: #fffdfa; --pink: #22201c; --ok: #2f6f49; --bad: #e07a6e; }
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; overflow: hidden; }
body { font-family: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: var(--ink);
  background: #2a2825; -webkit-font-smoothing: antialiased; font-feature-settings: "tnum" 1; }
#stage { position: fixed; inset: 0; }
#stage canvas { display: block; outline: none; }
#vignette { position: fixed; inset: 0; pointer-events: none; background: radial-gradient(120% 95% at 50% 42%, rgba(0,0,0,0) 55%, rgba(0,0,0,.38) 100%); }
header { position: fixed; top: 34px; left: 42px; pointer-events: none; max-width: 56vw; }
.eyebrow { font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: var(--muted); font-weight: 600; }
h1 { margin: 10px 0 8px; font-size: 32px; line-height: 1.08; letter-spacing: -.028em; font-weight: 650; }
.sub { font-size: 13.5px; color: var(--muted); }
nav { position: fixed; top: 34px; right: 42px; display: flex; gap: 26px; }
button { font: inherit; color: inherit; cursor: pointer; }
nav button { border: 0; background: none; padding: 4px 0; font-size: 13.5px; font-weight: 550; color: var(--ink); border-bottom: 1px solid transparent; }
nav button:hover { border-bottom-color: var(--ink); }
#checks-btn.bad { color: var(--bad); }
#checks-pop { position: fixed; top: 74px; right: 42px; width: 400px; max-height: 62vh; overflow: auto; padding: 10px 6px; border-radius: 14px; color: #22201c;
  background: rgba(255,253,250,.97); box-shadow: 0 24px 60px -24px rgba(40,30,20,.38), 0 0 0 1px var(--line); opacity: 0; transform: translateY(-6px); pointer-events: none; transition: .18s ease; }
body.show-checks #checks-pop { opacity: 1; transform: none; pointer-events: auto; }
#checks { list-style: none; margin: 0; padding: 0; }
#checks li { display: grid; grid-template-columns: 20px 1fr; gap: 2px 6px; padding: 8px 12px; font-size: 13px; }
#checks li .mark { grid-row: span 2; font-size: 12px; line-height: 19px; color: var(--ok); font-weight: 700; }
#checks li.fail .mark { color: var(--bad); } #checks li.warn .mark { color: #9a6514; }
#checks li .cn { font-weight: 550; } #checks li .cd { color: #8a8277; font-size: 12px; }
#checks li.fail .mark { color: #a8352c; }
.dock { position: fixed; left: 50%; bottom: 32px; transform: translateX(-50%); width: min(640px, calc(100vw - 40px)); display: grid; grid-template-columns: 44px 1fr auto; gap: 18px; align-items: center;
  padding: 12px 14px; border-radius: 20px; background: rgba(48,45,41,.72); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 22px 60px -30px rgba(0,0,0,.6), 0 0 0 1px var(--line); }
#play { width: 44px; height: 44px; border-radius: 50%; border: 0; background: var(--ink); color: #22201c; display: grid; place-items: center; }
#play svg { width: 16px; height: 16px; } #play .i-pause { display: none; } #play.on .i-play { display: none; } #play.on .i-pause { display: block; }
.meta { display: flex; justify-content: space-between; align-items: baseline; margin: 0 0 8px; font-size: 12px; color: var(--muted); letter-spacing: .02em; }
#angle { font-size: 14px; font-weight: 600; color: var(--ink); }
#scrub { -webkit-appearance: none; appearance: none; width: 100%; margin: 0; height: 18px; background: transparent; --p: 0%; }
#scrub::-webkit-slider-runnable-track { height: 4px; border-radius: 4px; background: linear-gradient(90deg, var(--ink) var(--p), rgba(242,238,230,.16) var(--p)); }
#scrub::-moz-range-track { height: 4px; border-radius: 4px; background: rgba(242,238,230,.16); }
#scrub::-moz-range-progress { height: 4px; border-radius: 4px; background: var(--ink); }
#scrub::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; margin-top: -6px; border-radius: 50%; background: #2a2825; border: 1.5px solid var(--ink); }
#scrub::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: #fff; border: 1.5px solid var(--ink); }
.seg { display: flex; gap: 2px; }
.seg button { border: 0; background: transparent; padding: 8px 11px; border-radius: 10px; font-size: 12.5px; font-weight: 550; color: var(--muted); }
.seg button:hover { background: rgba(242,238,230,.08); color: var(--ink); }
#dieline { position: fixed; top: 0; right: 0; bottom: 0; width: min(680px, 94vw); background: #fffdfa; color: #22201c; box-shadow: -30px 0 80px -40px rgba(40,30,20,.45);
  transform: translateX(102%); transition: transform .28s cubic-bezier(.2,.8,.2,1); display: flex; flex-direction: column; }
body.show-dieline #dieline { transform: none; }
.dl-head { display: flex; align-items: flex-start; justify-content: space-between; padding: 28px 30px 10px; }
.dl-head h2 { margin: 0; font-size: 18px; letter-spacing: -.01em; font-weight: 650; }
.dl-head p { margin: 5px 0 0; color: #8a8277; font-size: 12.5px; line-height: 1.5; max-width: 470px; }
#dieline-close { border: 0; color: #22201c; background: rgba(34,32,28,.06); width: 32px; height: 32px; border-radius: 50%; font-size: 15px; }
#dieline-art { flex: 1; min-height: 0; padding: 10px 30px; display: flex; align-items: center; justify-content: center; overflow: auto; }
#dieline-art svg { width: 100%; height: auto; max-height: 100%; }
.dl-foot { display: flex; gap: 10px; padding: 16px 30px 30px; }
.dl-foot button { flex: 1; height: 42px; border-radius: 12px; border: 0; box-shadow: 0 0 0 1px rgba(34,32,28,.14); background: #fff; color: #22201c; font-weight: 600; font-size: 13.5px; }
.dl-foot button.primary { background: #22201c; color: #fff; box-shadow: none; }
.hint { position: fixed; left: 42px; bottom: 42px; font-size: 12px; color: var(--muted); }
@media (max-width: 1320px) { .hint { display: none; } }
@media (max-width: 760px) { header { left: 20px; top: 20px; max-width: 80vw; } h1 { font-size: 23px; } nav { top: auto; bottom: 118px; right: 50%; transform: translateX(50%); } .hint { display: none; }
  #checks-pop { right: 12px; left: 12px; width: auto; top: auto; bottom: 160px; } .dock { bottom: 18px; } }
</style>
</head>
<body>
<div id="stage"></div>
<div id="vignette"></div>
<header>
  <div class="eyebrow">Fold engine · pop-up card</div>
  <h1>${esc(p.name)}</h1>
  <div class="sub">${esc(sub)}</div>
</header>
<nav><button id="checks-btn"></button><button id="dieline-btn">Dieline</button></nav>
<div id="checks-pop"><ul id="checks"></ul></div>
<div class="dock">
  <button id="play" aria-label="Play"><svg class="i-play" viewBox="0 0 16 16"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg><svg class="i-pause" viewBox="0 0 16 16"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/></svg></button>
  <div><div class="meta"><span>Opening</span><span id="angle"></span></div><input id="scrub" type="range" step="0.1" value="2"></div>
  <div class="seg"><button id="to-closed">Closed</button><button id="to-open">Open</button></div>
</div>
<div class="hint">Drag to look around · scroll to zoom · space to play</div>
<aside id="dieline">
  <div class="dl-head"><div><h2>Dieline</h2><p>${esc(`${report.measurements.sheet.width} × ${report.measurements.sheet.height} mm · cut ${Math.round(report.measurements.cutLength)} mm · fold ${Math.round(report.measurements.creaseLength)} mm.`)} ${vf ? "Glue each V-fold's tabs on the dotted marks, printed side down." : "Cut the solid lines, score the folds, then fold the card in half and push each block forward."}</p></div><button id="dieline-close" aria-label="Close">✕</button></div>
  <div id="dieline-art"></div>
  <div class="dl-foot"><button id="dl-svg" class="primary">Download SVG</button><button id="dl-dxf">Download DXF</button></div>
</aside>
<script>window.__CARD__ = ${safeJson(payload)};</script>
${viewerTags(opts.viewerModule, "card-viewer")}
</body>
</html>`;
}
