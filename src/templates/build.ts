import { Vec2, add2, sub2, scale2, norm2, dot2, len2, dist2, cross2 } from "../geometry/vec.js";
import { ensureCCW, removeDuplicates } from "../geometry/polygon.js";
import type { Panel, PanelRole, Seam, GlueJoint, Piece, Step, Pattern, Material, PieceExpectation } from "../pattern.js";
import { PATTERN_FORMAT } from "../pattern.js";

export const rect = (x0: number, y0: number, x1: number, y1: number): Vec2[] => [
  [x0, y0], [x1, y0], [x1, y1], [x0, y1],
];

/** Round the corners at the given vertex indices with radius r (clamped to fit). */
export function fillet(poly: Vec2[], corners: number[], r: number, segments = 6): Vec2[] {
  if (r <= 0) return poly;
  const n = poly.length;
  const out: Vec2[] = [];
  for (let i = 0; i < n; i++) {
    const V = poly[i];
    if (!corners.includes(i)) { out.push(V); continue; }
    const P = poly[(i - 1 + n) % n], N = poly[(i + 1) % n];
    const d1 = norm2(sub2(P, V)), d2 = norm2(sub2(N, V));
    const cosA = Math.max(-1, Math.min(1, dot2(d1, d2)));
    const ang = Math.acos(cosA);
    if (ang < 1e-3 || Math.abs(ang - Math.PI) < 1e-3) { out.push(V); continue; }
    const half = ang / 2;
    let td = r / Math.tan(half);
    const maxTd = 0.49 * Math.min(dist2(P, V), dist2(N, V));
    let rr = r;
    if (td > maxTd) { td = maxTd; rr = td * Math.tan(half); }
    const bis = norm2(add2(d1, d2));
    const C = add2(V, scale2(bis, rr / Math.sin(half)));
    const T1 = add2(V, scale2(d1, td)), T2 = add2(V, scale2(d2, td));
    const a0 = Math.atan2(T1[1] - C[1], T1[0] - C[0]);
    let a1 = Math.atan2(T2[1] - C[1], T2[0] - C[0]);
    // go the short way round
    let da = a1 - a0;
    while (da > Math.PI) da -= 2 * Math.PI;
    while (da < -Math.PI) da += 2 * Math.PI;
    out.push(T1);
    for (let k = 1; k < segments; k++) {
      const a = a0 + (da * k) / segments;
      out.push([C[0] + rr * Math.cos(a), C[1] + rr * Math.sin(a)]);
    }
    out.push(T2);
  }
  return removeDuplicates(out);
}

export interface FlapOpts {
  /** Shorten the fold line at each end, mm. */
  insetA?: number;
  insetB?: number;
  /** Pull the free edge in at each end, mm (makes a trapezoid). */
  taperA?: number;
  taperB?: number;
  /** Corner radius on the free edge, mm. */
  radius?: number;
}

/**
 * A flap hinged on the segment A→B of its parent, growing in direction n by `depth`.
 * Returns the outline and the hinge (shortened by the insets).
 */
export function flap(A: Vec2, B: Vec2, n: Vec2, depth: number, o: FlapOpts = {}) {
  const u = norm2(sub2(B, A));
  const nn = norm2(n);
  const a = add2(A, scale2(u, o.insetA ?? 0));
  const b = sub2(B, scale2(u, o.insetB ?? 0));
  const tb = add2(sub2(b, scale2(u, o.taperB ?? 0)), scale2(nn, depth));
  const ta = add2(add2(a, scale2(u, o.taperA ?? 0)), scale2(nn, depth));
  let poly: Vec2[] = [a, b, tb, ta];
  if (o.radius) poly = fillet(poly, [2, 3], o.radius);
  return { outline: poly, hinge: { a, b } };
}

/** Regular polygon with `sides` sides and apothem `apo`, one edge on segment A→B, growing toward n. */
export function regularOnEdge(A: Vec2, B: Vec2, n: Vec2, sides: number) {
  const u = norm2(sub2(B, A));
  const nn = norm2(n);
  const s = dist2(A, B);
  const apo = s / (2 * Math.tan(Math.PI / sides));
  const mid = scale2(add2(A, B), 0.5);
  const C = add2(mid, scale2(nn, apo));
  const R = s / (2 * Math.sin(Math.PI / sides));
  // local frame: x = u, y = nn ; edge 0 sits at angle -90° in local frame
  const pts: Vec2[] = [];
  for (let j = 0; j < sides; j++) {
    const phi = -Math.PI / 2 - Math.PI / sides + (j * 2 * Math.PI) / sides;
    const lx = R * Math.cos(phi), ly = R * Math.sin(phi);
    pts.push(add2(C, add2(scale2(u, lx), scale2(nn, ly))));
  }
  return { outline: pts, center: C, apothem: apo };
}

export class PatternBuilder {
  panels: Panel[] = [];
  seams: Seam[] = [];
  glue: GlueJoint[] = [];
  pieces: Piece[] = [];
  steps: Step[] = [];
  expect: Record<string, PieceExpectation> = {};
  notes: string[] = [];

  add(p: Omit<Panel, "outline"> & { outline: Vec2[] }): Panel {
    const panel: Panel = { ...p, outline: ensureCCW(removeDuplicates(p.outline)) };
    if (this.panels.some((x) => x.id === panel.id)) throw new Error(`Duplicate panel id ${panel.id}`);
    this.panels.push(panel);
    return panel;
  }

  get(id: string): Panel {
    const p = this.panels.find((x) => x.id === id);
    if (!p) throw new Error(`No panel ${id}`);
    return p;
  }

  step(label: string): number {
    const n = this.steps.length + 1;
    this.steps.push({ n, label });
    return n;
  }

  finish(name: string, template: string, params: Record<string, unknown>, material: Material, view?: Pattern["view"]): Pattern {
    return {
      format: PATTERN_FORMAT,
      name,
      template,
      params,
      units: "mm",
      material,
      panels: this.panels,
      seams: this.seams,
      glue: this.glue,
      pieces: this.pieces,
      steps: this.steps,
      expect: this.expect,
      view,
      notes: this.notes.length ? this.notes : undefined,
    };
  }
}

export interface TubeSpec {
  b: PatternBuilder;
  piece: string;
  prefix: string;
  x0: number;
  y0: number;
  widths: number[];
  labels: string[];
  height: number;
  /** Index of the panel that stays flat (fold-tree root). */
  root: number;
  /** Fold angle between consecutive walls, degrees. */
  angle: number;
  glueWidth: number;
  glueTaper: number;
  stepGlue: number;
  stepWalls: number;
}

/**
 * A row of walls folded into a closed tube, with a glue flap on the left of the first wall
 * that sticks inside the last wall. Returns the x position of each wall.
 */
export function tube(s: TubeSpec) {
  const { b, piece, prefix, height: h, y0 } = s;
  const xs: number[] = [];
  let x = s.x0;
  for (const w of s.widths) { xs.push(x); x += w; }
  const ids = s.widths.map((_, i) => `${prefix}${i}`);
  const n = s.widths.length;
  const mk = (i: number, parent?: number) => {
    const x0 = xs[i], x1 = xs[i] + s.widths[i];
    let hinge;
    if (parent !== undefined) {
      const hx = parent < i ? x0 : x1;
      hinge = { a: [hx, y0] as Vec2, b: [hx, y0 + h] as Vec2 };
    }
    b.add({
      id: ids[i], label: s.labels[i], role: "wall", piece,
      outline: rect(x0, y0, x1, y0 + h),
      parent: parent !== undefined ? ids[parent] : undefined,
      hinge, angle: parent !== undefined ? s.angle : undefined,
      step: parent !== undefined ? s.stepWalls : undefined,
    });
  };
  mk(s.root);
  for (let i = s.root - 1; i >= 0; i--) mk(i, i + 1);
  for (let i = s.root + 1; i < n; i++) mk(i, i - 1);
  const g = flap([xs[0], y0 + h], [xs[0], y0], [-1, 0], s.glueWidth, { taperA: s.glueTaper, taperB: s.glueTaper });
  b.add({
    id: `${prefix}glue`, label: "Glue flap", role: "glue", piece, outline: g.outline,
    parent: ids[0], hinge: g.hinge, angle: s.angle, step: s.stepGlue, layer: 1,
  });
  b.glue.push({ flap: `${prefix}glue`, target: ids[n - 1] });
  const xr = xs[n - 1] + s.widths[n - 1];
  b.seams.push({
    label: "Closing corner",
    a: { panel: ids[n - 1], a: [xr, y0], b: [xr, y0 + h] },
    b: { panel: ids[0], a: [xs[0], y0], b: [xs[0], y0 + h] },
  });
  return { xs, ids, right: xr };
}

export interface TraySpec {
  b: PatternBuilder;
  piece: string;
  prefix: string;
  /** Base origin (lower-left corner) on the sheet. */
  x0: number;
  y0: number;
  /** Base size between mid-planes. */
  a: number;
  bb: number;
  /** Wall height (front/back, left/right may differ). */
  hFront: number;
  hBack: number;
  hSide: number;
  t: number;
  glueWidth: number;
  stepFlaps: number;
  stepWalls: number;
  labels?: { base?: string; front?: string; back?: string; left?: string; right?: string };
  /** Rounded top corners on the back wall (display header). */
  backRadius?: number;
  /** Side walls slope from hFront at the front to hSide at the back when true. */
  slopedSides?: boolean;
}

/** An open tray: base, four walls, and glue flaps folded from the side walls onto the inside of front and back. */
export function tray(s: TraySpec) {
  const { b, piece, prefix: p, x0, y0, a, bb, t } = s;
  const L = s.labels ?? {};
  const base = `${p}base`;
  b.add({ id: base, label: L.base ?? "Base", role: "base", piece, outline: rect(x0, y0, x0 + a, y0 + bb) });
  // front (y < y0) and back (y > y0 + bb)
  b.add({
    id: `${p}front`, label: L.front ?? "Front", role: "wall", piece,
    outline: rect(x0, y0 - s.hFront, x0 + a, y0), parent: base,
    hinge: { a: [x0, y0], b: [x0 + a, y0] }, angle: 90, step: s.stepWalls,
  });
  let back = rect(x0, y0 + bb, x0 + a, y0 + bb + s.hBack);
  if (s.backRadius) back = fillet(back, [2, 3], s.backRadius);
  b.add({
    id: `${p}back`, label: L.back ?? "Back", role: "wall", piece, outline: back, parent: base,
    hinge: { a: [x0, y0 + bb], b: [x0 + a, y0 + bb] }, angle: 90, step: s.stepWalls,
  });
  // side walls (left x < x0, right x > x0 + a); height runs along -x / +x
  const hl = s.hSide, hf = s.slopedSides ? s.hFront : hl, hbk = hl;
  const left: Vec2[] = [[x0, y0], [x0, y0 + bb], [x0 - hbk, y0 + bb], [x0 - hf, y0]];
  const right: Vec2[] = [[x0 + a, y0], [x0 + a + hf, y0], [x0 + a + hbk, y0 + bb], [x0 + a, y0 + bb]];
  for (const [side, outline, sx] of [["left", left, -1], ["right", right, 1]] as const) {
    const id = `${p}${side}`;
    b.add({
      id, label: (side === "left" ? L.left : L.right) ?? (side === "left" ? "Left side" : "Right side"),
      role: "wall", piece, outline, parent: base,
      hinge: { a: [x0 + (sx > 0 ? a : 0), y0], b: [x0 + (sx > 0 ? a : 0), y0 + bb] },
      angle: 90, step: s.stepWalls,
    });
    const ex = x0 + (sx > 0 ? a : 0);
    const g = Math.min(s.glueWidth, a * 0.45);
    const taper = Math.min(g * 0.5, 4);
    const clear = t * 1.5;
    // front glue flap, hinged on the side wall's front edge, folds onto the inside of the front wall
    const fA: Vec2 = [ex, y0], fB: Vec2 = [ex + sx * hf, y0];
    const ff = flap(fA, fB, [0, -1], g, { insetB: clear, taperB: taper, taperA: 0 });
    b.add({
      id: `${id}-glueF`, label: "Corner glue flap", role: "glue", piece, outline: ff.outline,
      parent: id, hinge: ff.hinge, angle: 90, step: s.stepFlaps, layer: 1,
    });
    b.glue.push({ flap: `${id}-glueF`, target: `${p}front` });
    const bA: Vec2 = [ex, y0 + bb], bB: Vec2 = [ex + sx * hbk, y0 + bb];
    const fb = flap(bA, bB, [0, 1], g, { insetB: clear, taperB: taper, taperA: 0 });
    b.add({
      id: `${id}-glueB`, label: "Corner glue flap", role: "glue", piece, outline: fb.outline,
      parent: id, hinge: fb.hinge, angle: 90, step: s.stepFlaps, layer: 1,
    });
    b.glue.push({ flap: `${id}-glueB`, target: `${p}back` });
  }
  return { base, cx: x0 + a / 2, cy: y0 + bb / 2 };
}
