import polygonClipping from "polygon-clipping";
import type { Vec2 } from "../geometry/vec.js";
import type { Pattern, Panel, Link, Mark } from "../pattern.js";
import { PATTERN_FORMAT } from "../pattern.js";
import type { CardSpec, ElementSpec, StepSpec, VFoldSpec, Motion, CardData } from "./types.js";
import { roofPoints, autoRoof, faceOpenings, vShape } from "./shapes.js";

export class CardError extends Error {
  constructor(public errors: string[]) { super(errors.join(" ")); }
}

export const CARD_DEFAULTS = { width: 150, depth: 105, thickness: 0.3, color: "#f5f1e8" };
export const ROOFS = ["flat", "gable", "arch", "tiers", "spire", "crenels", "sawtooth", "custom"] as const;
export const V_SHAPES = ["tree", "forest", "mountains", "heart", "house", "castle", "rect", "custom"] as const;
const V_COLORS: Record<string, string> = {
  tree: "#5d8a5e", forest: "#3f6b4c", mountains: "#7189a8", heart: "#cf4a52", house: "#c98a5b", castle: "#a3a7ad", rect: "#e0be63", custom: "#8b7bb5",
};

/** Clearance between a glue tab and the spine, mm. */
const SPINE_CLEARANCE = 1.5;

const isNum = (v: unknown) => typeof v === "number" && Number.isFinite(v);
const r2 = (x: number) => Math.round(x * 100) / 100;

/** Fills in defaults and rejects input that cannot be built at all. Rules of paper engineering are checked later by validateCard. */
export function resolveCard(input: unknown): CardSpec {
  const errors: string[] = [];
  const x = (input ?? {}) as Record<string, any>;
  if (typeof x !== "object" || Array.isArray(x)) throw new CardError(["A card must be a JSON object with `card` and `elements`."]);
  const card = { ...CARD_DEFAULTS, ...(x.card ?? {}) };
  for (const k of ["width", "depth", "thickness"] as const) {
    if (!isNum(card[k]) || card[k] <= 0) errors.push(`card.${k} must be a positive number of mm (got ${JSON.stringify(card[k])}).`);
  }
  if (isNum(card.width) && (card.width < 60 || card.width > 600)) errors.push(`card.width = ${card.width} mm: use 60 to 600 mm.`);
  if (isNum(card.depth) && (card.depth < 40 || card.depth > 400)) errors.push(`card.depth = ${card.depth} mm: use 40 to 400 mm.`);
  if (isNum(card.thickness) && card.thickness > 1.2) errors.push(`card.thickness = ${card.thickness} mm is too thick to fold a pop-up; use 0.2 to 0.5 mm cardstock.`);
  if (!Array.isArray(x.elements) || !x.elements.length) errors.push("A card needs a non-empty `elements` array (steps and V-folds).");
  if (Array.isArray(x.elements) && x.elements.length > 24) errors.push(`${x.elements.length} elements is too many for one card (24 at most).`);
  const elements: ElementSpec[] = [];
  (Array.isArray(x.elements) ? x.elements : []).forEach((e: any, i: number) => {
    const where = `elements[${i}]`;
    if (!e || typeof e !== "object") { errors.push(`${where} must be an object.`); return; }
    if (e.type === "step") {
      for (const k of ["x", "width", "depth", "height"]) if (!isNum(e[k])) errors.push(`${where} (step) needs a number \`${k}\` in mm.`);
      for (const k of ["width", "depth", "height"]) if (isNum(e[k]) && e[k] <= 0) errors.push(`${where}.${k} must be positive.`);
      const roof = e.roof ?? "flat";
      if (!ROOFS.includes(roof)) errors.push(`${where}.roof must be one of ${ROOFS.join(", ")} (got "${roof}").`);
      if (roof === "custom" && !validPoints(e.roofPoints)) errors.push(`${where}.roofPoints must be a list of [u, v] points for a custom roof.`);
      if (e.windows !== undefined && (!isNum(e.windows?.rows) || !isNum(e.windows?.cols) || e.windows.rows < 0 || e.windows.cols < 0 || e.windows.rows > 12 || e.windows.cols > 12))
        errors.push(`${where}.windows must be {"rows": 0-12, "cols": 0-12}.`);
      const s: StepSpec = {
        type: "step", x: e.x, width: e.width, depth: e.depth, height: e.height, roof,
        roofHeight: isNum(e.roofHeight) && e.roofHeight > 0 ? e.roofHeight : roof === "custom" ? 0 : autoRoof(roof, e.width, e.depth),
        ...(e.roofPoints ? { roofPoints: e.roofPoints } : {}),
        ...(e.windows ? { windows: { rows: Math.round(e.windows.rows), cols: Math.round(e.windows.cols), shape: e.windows.shape ?? "square" } } : {}),
        door: !!e.door, label: e.label ? String(e.label) : `Block ${elements.filter((q) => q.type === "step").length + 1}`,
        ...(e.color ? { color: String(e.color) } : {}),
      };
      elements.push(s);
    } else if (e.type === "vfold") {
      for (const k of ["at", "width", "height"]) if (!isNum(e[k])) errors.push(`${where} (vfold) needs a number \`${k}\` in mm.`);
      for (const k of ["width", "height"]) if (isNum(e[k]) && e[k] <= 0) errors.push(`${where}.${k} must be positive.`);
      const shape = e.shape ?? "rect";
      if (!V_SHAPES.includes(shape)) errors.push(`${where}.shape must be one of ${V_SHAPES.join(", ")} (got "${shape}").`);
      if (shape === "custom" && !validPoints(e.points)) errors.push(`${where}.points must be a list of [x, y] points for a custom shape.`);
      if (e.angle !== undefined && !isNum(e.angle)) errors.push(`${where}.angle must be a number of degrees.`);
      const s: VFoldSpec = {
        type: "vfold", at: e.at, angle: isNum(e.angle) ? e.angle : 45, width: e.width, height: e.height, shape,
        ...(e.points ? { points: e.points } : {}),
        tab: isNum(e.tab) && e.tab > 0 ? e.tab : 9,
        label: e.label ? String(e.label) : `${cap(shape)} ${elements.filter((q) => q.type === "vfold").length + 1}`,
        color: e.color ? String(e.color) : V_COLORS[shape] ?? V_COLORS.custom,
      };
      elements.push(s);
    } else {
      errors.push(`${where}.type must be "step" (cut from the card, stands at 90°) or "vfold" (glued piece, stands at 180°); got ${JSON.stringify(e.type)}.`);
    }
  });
  if (errors.length) throw new CardError(errors);
  return { name: x.name ? String(x.name) : "Pop-up card", card, elements };
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const validPoints = (p: unknown) => Array.isArray(p) && p.length >= 3 && p.length <= 400 && p.every((q) => Array.isArray(q) && q.length === 2 && isNum(q[0]) && isNum(q[1]));

/** Builds the flat dieline and the motion of every panel. */
export function buildCard(input: unknown): Pattern {
  const spec = resolveCard(input);
  const W = spec.card!.width!, D = spec.card!.depth!, T = spec.card!.thickness!;
  const cardColor = spec.card!.color!;
  const steps = spec.elements.map((e, i) => ({ e, i })).filter((x) => x.e.type === "step") as { e: StepSpec; i: number }[];
  const vfolds = spec.elements.map((e, i) => ({ e, i })).filter((x) => x.e.type === "vfold") as { e: VFoldSpec; i: number }[];
  const display = steps.length ? 90 : 180;
  const panels: Panel[] = [];
  const links: Link[] = [];
  const marks: Mark[] = [];
  const motions: Record<string, Motion> = {};
  const colors: Record<string, string> = {};
  const element: Record<string, number> = {};
  const glued: CardData["glued"] = [];
  const P1 = display === 90 ? "Floor page" : "Right page", P2 = display === 90 ? "Back page" : "Left page";

  // pages, with the notches the blocks are cut from
  const sorted = [...steps].sort((a, b) => a.e.x - b.e.x);
  const p1: Vec2[] = [[0, -D], [W, -D], [W, 0]];
  for (const { e } of [...sorted].reverse()) p1.push([e.x + e.width, 0], [e.x + e.width, -e.depth], [e.x, -e.depth], [e.x, 0]);
  p1.push([0, 0]);
  const p2: Vec2[] = [[0, 0]];
  for (const { e } of sorted) p2.push([e.x, 0], [e.x, e.height], [e.x + e.width, e.height], [e.x + e.width, 0]);
  p2.push([W, 0], [W, D], [0, D]);
  const spine: { a: Vec2; b: Vec2 }[] = [];
  let cur = 0;
  for (const { e } of sorted) {
    if (e.x > cur + 0.01) spine.push({ a: [cur, 0], b: [e.x, 0] });
    cur = Math.max(cur, e.x + e.width);
  }
  if (W > cur + 0.01) spine.push({ a: [cur, 0], b: [W, 0] });
  panels.push({ id: "page-1", label: P1, role: "base", piece: "card", outline: dedupe(p1) });
  panels.push({ id: "page-2", label: P2, role: "base", piece: "card", outline: dedupe(p2), parent: "page-1", hinge: { a: [0, 0], b: [W, 0], segments: spine }, angle: -180, step: 1 });
  motions["page-1"] = { kind: "base" };
  motions["page-2"] = { kind: "turn", axisY: 0, k: 1 };
  colors["page-1"] = colors["page-2"] = cardColor;
  element["page-1"] = element["page-2"] = -1;

  for (const { e, i } of steps) {
    const x0 = e.x, x1 = e.x + e.width, d = e.depth, h = e.height, P = h - d;
    const roof = roofPoints(e.roof ?? "flat", e.width, e.roofHeight ?? 0, e.roofPoints);
    const front: Vec2[] = [[x0, -d], [x1, -d], [x1, P]];
    for (const [u, v] of [...roof].reverse()) front.push([x0 + u, P + v]);
    front.push([x0, P]);
    const top: Vec2[] = [[x0, P]];
    for (const [u, v] of roof) top.push([x0 + u, P + v]);
    top.push([x1, P], [x1, h], [x0, h]);
    const holes = faceOpenings(e.width, h, { windows: e.windows, door: e.door }).map((o) => o.map(([u, v]) => [r2(x0 + u), r2(-d + v)] as Vec2));
    const fid = `step-${i}-front`, tid = `step-${i}-top`;
    const topSegs = roof.length
      ? [{ a: [x0, P] as Vec2, b: [x0 + roof[0][0], P] as Vec2 }, { a: [x0 + roof[roof.length - 1][0], P] as Vec2, b: [x1, P] as Vec2 }].filter((s) => s.b[0] - s.a[0] > 0.01)
      : undefined;
    panels.push({ id: fid, label: `${e.label} front`, role: "wall", piece: "card", outline: dedupe(front), parent: "page-1", hinge: { a: [x0, -d], b: [x1, -d] }, angle: -90, step: 1, ...(holes.length ? { holes } : {}) });
    panels.push({ id: tid, label: `${e.label} top`, role: "wall", piece: "card", outline: dedupe(top), parent: fid, hinge: { a: [x0, P], b: [x1, P], ...(topSegs ? { segments: topSegs } : {}) }, angle: 90, step: 1 });
    links.push({ label: `${e.label} back fold`, panel: tid, other: "page-2", a: [x0, h], b: [x1, h], angle: -90 });
    motions[fid] = { kind: "turn", parent: undefined, axisY: -d, k: 1 };
    motions[tid] = { kind: "turn", parent: fid, axisY: P, k: -1 };
    colors[fid] = colors[tid] = e.color ?? cardColor;
    element[fid] = element[tid] = i;
  }

  // V-fold pieces, laid out in columns to the right of the card
  let colX = W + 18, colTop = D, colW = 0;
  for (const { e, i } of vfolds) {
    const a = ((e.angle ?? 45) * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a), tWant = e.tab ?? 9, t = tWant;
    const sil = vShape(e.shape ?? "rect", e.width, e.height, e.points);
    const right = clipHalf(sil, 1), left = clipHalf(sil, -1);
    const W2 = e.width / 2;
    if (colTop - e.height - t < -D && colTop < D) { colX += colW + 14; colTop = D; colW = 0; }
    const origin: Vec2 = [r2(colX + W2), r2(colTop - e.height)];
    colTop = colTop - e.height - t - 17;
    colW = Math.max(colW, e.width);
    const at = (q: Vec2): Vec2 => [r2(q[0] + origin[0]), r2(q[1] + origin[1])];
    const ridgeTop = ridgeHeight(right ?? [], left ?? []);
    const baseR = baseLength(right ?? [], 1), baseL = baseLength(left ?? [], -1);
    const id = (k: string) => `v-${i}-${k}`;
    const piece = `v-${i}`;
    const rid = id("right"), lid = id("left");
    if (right) panels.push({ id: rid, label: `${e.label} right half`, role: "wall", piece, outline: dedupe(right.map(at)) });
    if (left) panels.push({ id: lid, label: `${e.label} left half`, role: "wall", piece, outline: dedupe(left.map(at)), parent: rid, hinge: { a: at([0, 0]), b: at([0, Math.max(ridgeTop, 0.01)]) }, angle: 120, step: 1 });
    motions[rid] = { kind: "vfold", part: "right", origin, at: e.at, angle: e.angle ?? 45 };
    motions[lid] = { kind: "vfold", part: "left", origin, at: e.at, angle: e.angle ?? 45 };
    // glue tabs: start clear of the spine, taper at the outer end
    for (const side of [1, -1] as const) {
      const base = side === 1 ? baseR : baseL;
      // a small piece gets shallower tabs so they still fit along its base (never under 5 mm)
      const t = Math.max(5, Math.min(tWant, (base - 6 - SPINE_CLEARANCE / s) / (0.7 + c / s)));
      const x0 = SPINE_CLEARANCE / s, x0b = (t * c + SPINE_CLEARANCE) / s;
      const xe = base, xeb = base - t * 0.7;
      const tab: Vec2[] = [[x0b, -t], [xeb, -t], [xe, 0], [x0, 0]].map(([x, y]) => [r2(side * x), r2(y)] as Vec2);
      const ok = xeb - x0b > 1 && xe - x0 > 2;
      const tid = id(side === 1 ? "tab-right" : "tab-left");
      const outline = side === 1 ? tab : [...tab].reverse();
      if (ok) {
        panels.push({ id: tid, label: `${e.label} ${side === 1 ? "right" : "left"} tab`, role: "glue", piece, outline: outline.map(at),
          parent: side === 1 ? rid : lid, hinge: { a: at([side * x0, 0]), b: at([side * xe, 0]) }, angle: 90, step: 1 });
        motions[tid] = { kind: "vfold", part: side === 1 ? "tab-right" : "tab-left", origin, at: e.at, angle: e.angle ?? 45 };
        glued.push({ panel: tid, target: side === 1 ? "page-1" : "page-2" });
        // where the tab lands on the card
        const g: Vec2 = side === 1 ? [c, -s] : [c, s], w: Vec2 = side === 1 ? [s, c] : [s, -c];
        const land = tab.map(([x, y]): Vec2 => [r2(e.at + Math.abs(x) * g[0] + -y * w[0]), r2(Math.abs(x) * g[1] + -y * w[1])]);
        marks.push({ outline: land, label: side === 1 ? `${e.label}` : undefined });
        colors[tid] = e.color!;
        element[tid] = i;
      }
    }
    colors[rid] = colors[lid] = e.color!;
    element[rid] = element[lid] = i;
  }

  const data: CardData = { spec, width: W, depth: D, display, motions, glued, colors, element };
  const name = spec.name ?? "Pop-up card";
  return {
    format: PATTERN_FORMAT,
    kind: "card",
    name,
    template: "popup-card",
    params: spec as unknown as Record<string, unknown>,
    units: "mm",
    material: { name: "cardstock", thickness: T, finish: "white" },
    panels,
    seams: [],
    glue: glued.map((g) => ({ flap: g.panel, target: g.target })),
    pieces: [{ id: "card", label: "Card", root: "page-1" }, ...vfolds.map(({ e, i }) => ({ id: `v-${i}`, label: e.label!, root: `v-${i}-right` }))],
    steps: [{ n: 1, label: "Open the card" }],
    links,
    marks,
    card: data,
    view: { caption: `${W} × ${2 * D} mm open, ${W} × ${D} mm closed · seen at ${display}°` },
  };
}

function dedupe(poly: Vec2[]): Vec2[] {
  const out: Vec2[] = [];
  for (const p of poly) {
    const q = out[out.length - 1];
    if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6) out.push(p);
  }
  while (out.length > 1 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) < 1e-6) out.pop();
  // drop collinear points
  const res: Vec2[] = [];
  for (let i = 0; i < out.length; i++) {
    const a = out[(i - 1 + out.length) % out.length], b = out[i], c = out[(i + 1) % out.length];
    const cr = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
    if (Math.abs(cr) > 1e-7) res.push(b);
  }
  return res;
}

/** The part of a silhouette on one side of x = 0 (side 1: x >= 0), or null when it is not one single polygon. */
function clipHalf(sil: Vec2[], side: 1 | -1): Vec2[] | null {
  const big = 1e5;
  const half: Vec2[] = side === 1 ? [[0, -big], [big, -big], [big, big], [0, big]] : [[-big, -big], [0, -big], [0, big], [-big, big]];
  try {
    const res = polygonClipping.intersection([sil] as any, [half] as any) as unknown as Vec2[][][];
    if (res.length !== 1 || res[0].length !== 1) return null;
    const ring = res[0][0].slice(0, -1).map(([x, y]) => [r2(x), r2(y)] as Vec2);
    return ring;
  } catch {
    return null;
  }
}

/** Length of the centre fold: the part of x = 0 shared by both halves, from the base up. */
export function ridgeHeight(right: Vec2[], left: Vec2[]): number {
  const on = (poly: Vec2[]) => {
    let top = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      if (Math.abs(a[0]) < 1e-6 && Math.abs(b[0]) < 1e-6) top = Math.max(top, a[1], b[1]);
    }
    return top;
  };
  return Math.min(on(right), on(left));
}

/** How far the base (the edge on y = 0) runs from the centre fold. */
export function baseLength(poly: Vec2[], side: 1 | -1): number {
  let best = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    if (Math.abs(a[1]) < 1e-6 && Math.abs(b[1]) < 1e-6) {
      const lo = Math.min(side * a[0], side * b[0]), hi = Math.max(side * a[0], side * b[0]);
      if (lo < 0.01) best = Math.max(best, hi);
    }
  }
  return best;
}
