import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { Pattern } from "../pattern.js";
import type { Report, ValidateOptions } from "../validate.js";
import { buildCard } from "./build.js";
import { validateCard } from "./check.js";
import { toSvg, SvgProfile } from "../export/svg.js";
import { toDxf } from "../export/dxf.js";
import { slugify } from "../export/preview.js";
import { toCardPreviewHtml } from "../export/card-preview.js";
import type { Format } from "../files.js";

export { buildCard, resolveCard, CardError, ROOFS, V_SHAPES, CARD_DEFAULTS } from "./build.js";
export { validateCard } from "./check.js";
export { cardTransforms } from "./motion.js";
export { cardReportText } from "./report.js";
export { CARD_PRESETS } from "./presets.js";
export { toCardPreviewHtml } from "../export/card-preview.js";
export type { CardSpec, StepSpec, VFoldSpec, ElementSpec, CardData } from "./types.js";

/** Builds and checks a card in one call. */
export function makeCard(spec: unknown, opts: ValidateOptions = {}): { pattern: Pattern; report: Report } {
  const pattern = buildCard(spec);
  return { pattern, report: validateCard(pattern, opts) };
}

export function writeCard(p: Pattern, report: Report, outDir: string, formats: Format[] = ["svg", "dxf", "json", "preview"], baseName?: string): Record<string, string> {
  const dir = resolve(outDir);
  mkdirSync(dir, { recursive: true });
  const base = baseName ? slugify(baseName) : slugify(p.name);
  const files: Record<string, string> = {};
  const put = (key: string, name: string, data: string) => { const f = join(dir, name); writeFileSync(f, data); files[key] = f; };
  for (const fmt of formats) {
    if (fmt === "svg") put("svg", `${base}.svg`, toSvg(p, { profile: "print" }));
    else if (fmt === "cricut" || fmt === "laser") put(fmt, `${base}.${fmt}.svg`, toSvg(p, { profile: fmt as SvgProfile }));
    else if (fmt === "dxf") put("dxf", `${base}.dxf`, toDxf(p));
    else if (fmt === "json") put("json", `${base}.card.json`, JSON.stringify(p.card!.spec, null, 2));
    else if (fmt === "preview") put("preview", `${base}.preview.html`, toCardPreviewHtml(p, report));
  }
  return files;
}

/** What an AI needs to know to describe a card: the two kinds of element, every field, the shapes and the rules. */
export const CARD_GUIDE = `A pop-up card is described as JSON: {"name", "card": {"width", "depth", "thickness", "color"}, "elements": [...]}.

Card frame (mm): the spine (centre fold) runs along x from 0 to card.width. Page 1 is on one side of it (depth card.depth), page 2 on the other. Defaults: width 150, depth 105 (A6 closed, A5 open), thickness 0.3 mm cardstock.

Two kinds of element. Use one kind per card: blocks stand at 90° and lie flat at 180°, V-folds stand best at 180°.

1. "step": a block cut from the card itself (kirigami, parallel fold). One sheet, no glue. The card is seen half open at 90°, like a stage: page 1 is the floor, page 2 the back wall.
   Fields: x (left edge along the spine), width, depth (how far the front face stands out from the back wall), height (front face height), roof ("flat", "gable", "arch", "tiers", "spire", "crenels", "sawtooth" or "custom" with roofPoints [[u, v], ...], u from 0 to width, v up from the top, first and last v = 0), roofHeight (0 = automatic), windows {"rows", "cols", "shape": "square" | "arched" | "round"}, door (true/false), label, color.
   Rules: at least 5 mm from the card's side edges and 3 mm between blocks; roof height at most depth - 3; depth + height + roof at most card.depth so it closes inside the card.
   Skylines look best with blocks of different heights and depths side by side.

2. "vfold": a separate piece glued across the spine with two tabs. The card is seen open flat at 180°, looking along the spine from x = 0. The piece leans toward x = 0 when the card closes.
   Fields: at (where the foot of its centre fold sits on the spine), angle (glue lines to spine, 15° to 80°, default 45: larger angles open the V flatter and face you more), width (both halves), height, shape ("tree", "forest", "mountains", "heart", "house", "castle", "rect" or "custom" with points [[x, y], ...], x from -width/2 to width/2, y from 0 up), tab (glue tab depth, default 9), label, color.
   Rules: it must close inside the card (height × sin(angle) at most \`at\`, and the halves must stay on the pages). Give layered V-folds the same angle: they then move in parallel and never collide. Put tall ones at the back (large \`at\`) and small ones in front.

The engine builds the dieline, moves the card from closed to flat, and reports every problem with a fix: paper too thin between cuts, a part that sticks out of the closed card, parts that collide while it opens, glue tabs that miss the paper.`;
