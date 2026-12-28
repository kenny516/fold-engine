/**
 * Does the folded box stay shut? Folding a panel is not enough: board springs back, so every panel
 * that folds must be kept in place by something once the box is closed. Three things do that:
 *
 * - glue: the panel (or a flap of it) is glued to the rest of the box;
 * - something in the way: the panel, or a flap hanging from it, lies against another panel that is
 *   itself held, on the side it would move to when it opens. A tuck flap inside a wall holds a lid
 *   this way (by friction), and a lid holds the dust flaps under it;
 * - a lid piece that fits over a base deeply enough (telescope boxes).
 *
 * The check opens every fold by a couple of degrees and looks which way each panel moves, so it works
 * for any pattern, not just the templates.
 */
import { Vec2, Vec3, Affine, sub3, add3, dot3, cross3, norm3, len3, scale3, applyAffine, to3 } from "./geometry/vec.js";
import { intersection, area, centroid } from "./geometry/polygon.js";
import { transforms, printedNormal } from "./fold.js";
import type { Pattern, Panel } from "./pattern.js";
import type { Issue } from "./validate.js";

export type HoldKind = "root" | "flat" | "glue" | "tuck" | "under";

export interface Hold {
  panel: string;
  held: boolean;
  how?: HoldKind;
  /** Panel it rests against (tuck, under) or is glued to. */
  by?: string;
  /** Panel of its own that does the holding (the tuck flap for a lid). */
  via?: string;
  /** How far a tuck goes in, mm. */
  depth?: number;
}

export interface ClosureResult {
  issues: Issue[];
  holds: Hold[];
  /** One line for the check list. */
  detail: string;
}

interface Geo {
  panel: Panel;
  m: Affine;
  pts: Vec3[];
  normal: Vec3;
}

interface Contact {
  /** Panel that would move. */
  x: string;
  /** Panel it rests against. */
  d: string;
  /** Overlap, in d's plane coordinates. */
  polys: Vec2[][];
  area: number;
  o: Vec3;
  u: Vec3;
  v: Vec3;
}

const TUCK_MIN = 8;

function basis(n: Vec3): [Vec3, Vec3] {
  const ref: Vec3 = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  const u = norm3(cross3(n, ref));
  return [u, cross3(n, u)];
}
const proj = (pts: Vec3[], o: Vec3, u: Vec3, v: Vec3): Vec2[] => pts.map((q) => { const d = sub3(q, o); return [dot3(d, u), dot3(d, v)]; });
const lift = (c: Vec2, o: Vec3, u: Vec3, v: Vec3): Vec3 => add3(o, add3(scale3(u, c[0]), scale3(v, c[1])));

/** Inverse of a rigid motion applied to a point. */
function unapply(m: Affine, q: Vec3): Vec3 {
  const d = sub3(q, m.t), r = m.r;
  return [r[0] * d[0] + r[3] * d[1] + r[6] * d[2], r[1] * d[0] + r[4] * d[1] + r[7] * d[2], r[2] * d[0] + r[5] * d[1] + r[8] * d[2]];
}

/** Extent of a set of points along a direction. */
function extent(polys: Vec2[][], dir: Vec2): number {
  let lo = Infinity, hi = -Infinity;
  for (const poly of polys) for (const q of poly) { const s = q[0] * dir[0] + q[1] * dir[1]; lo = Math.min(lo, s); hi = Math.max(hi, s); }
  return hi > lo ? hi - lo : 0;
}

/** Depth of a panel away from its fold line, mm. */
function hingeDepth(panel: Panel): number {
  if (!panel.hinge) return 0;
  const { a, b } = panel.hinge;
  const ux = b[0] - a[0], uy = b[1] - a[1], l = Math.hypot(ux, uy) || 1;
  return Math.max(...panel.outline.map((q) => Math.abs((ux * (q[1] - a[1]) - uy * (q[0] - a[0])) / l)));
}

export function checkClosure(p: Pattern, T: Map<string, Affine>, tol: number): ClosureResult {
  const issues: Issue[] = [];
  const t = p.material.thickness;
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const label = (id: string) => byId.get(id)?.label ?? id;
  const children = new Map<string, string[]>();
  for (const x of p.panels) if (x.parent) children.set(x.parent, [...(children.get(x.parent) ?? []), x.id]);
  const subtree = (id: string) => {
    const out = new Set<string>([id]);
    const stack = [id];
    while (stack.length) for (const c of children.get(stack.pop()!) ?? []) if (!out.has(c)) { out.add(c); stack.push(c); }
    return out;
  };
  const geo = new Map<string, Geo>(p.panels.map((x) => {
    const m = T.get(x.id)!;
    return [x.id, { panel: x, m, pts: x.outline.map((q) => applyAffine(m, to3(q))), normal: printedNormal(m) }];
  }));
  const glued = new Set(p.glue.flatMap((g) => [`${g.flap}|${g.target}`, `${g.target}|${g.flap}`]));

  // Panels lying on each other once folded, on different layers.
  const contacts: Contact[] = [];
  const list = [...geo.values()];
  for (let i = 0; i < list.length; i++) {
    for (let j = 0; j < list.length; j++) {
      if (i === j) continue;
      const X = list[i], D = list[j];
      if ((X.panel.layer ?? 0) === (D.panel.layer ?? 0)) continue;
      if (glued.has(`${X.panel.id}|${D.panel.id}`)) continue;
      if (len3(cross3(X.normal, D.normal)) > 1e-3) continue;
      if (Math.abs(dot3(sub3(X.pts[0], D.pts[0]), D.normal)) > 0.1) continue;
      const [u, v] = basis(D.normal);
      const o = D.pts[0];
      const polys = intersection(proj(X.pts, o, u, v), proj(D.pts, o, u, v)).filter((q) => area(q) > 0.05);
      const a = polys.reduce((s, q) => s + area(q), 0);
      if (a < 1) continue;
      contacts.push({ x: X.panel.id, d: D.panel.id, polys, area: a, o, u, v });
    }
  }

  // For every fold, which panels would stop it opening?
  const holds = new Map<string, Hold>();
  const deps = new Map<string, { d: string; via: string; c: Contact }[]>();
  for (const P of p.panels) {
    if (!P.parent) { holds.set(P.id, { panel: P.id, held: true, how: "root" }); continue; }
    const ang = Math.abs(P.angle ?? 0);
    if (ang < 1) { holds.set(P.id, { panel: P.id, held: true, how: "flat" }); continue; }
    const S = subtree(P.id);
    const g = p.glue.find((x) => S.has(x.flap) !== S.has(x.target));
    if (g) { holds.set(P.id, { panel: P.id, held: true, how: "glue", via: S.has(g.flap) ? g.flap : g.target, by: S.has(g.flap) ? g.target : g.flap }); continue; }
    const mine = contacts.filter((c) => S.has(c.x) && !S.has(c.d));
    if (!mine.length) continue;
    // open this fold by a couple of degrees and see which way the touching parts move
    const delta = Math.min(2, ang / 2);
    const opened = transforms(p, { fold: (x) => (x.id === P.id ? 1 - delta / ang : 1), pose: () => 1 });
    const blocking: { d: string; via: string; c: Contact }[] = [];
    for (const c of mine) {
      const X = geo.get(c.x)!, D = geo.get(c.d)!;
      // the overlap point that moves most toward the other panel decides
      let best = -Infinity;
      for (const poly of c.polys) for (const pt of [...poly, centroid(poly)]) {
        const q = lift(pt, c.o, c.u, c.v);
        const mv = sub3(applyAffine(opened.get(c.x)!, unapply(X.m, q)), q);
        const s = dot3(mv, D.normal);
        const toward = (X.panel.layer ?? 0) > (D.panel.layer ?? 0) ? s : -s;
        const l = len3(mv);
        if (l > 1e-6) best = Math.max(best, toward > 1e-3 && toward > 0.01 * l ? toward : -1);
      }
      if (best > 0) blocking.push({ d: c.d, via: c.x, c });
    }
    if (blocking.length) deps.set(P.id, blocking);
  }

  // Held if something in the way is itself held. Repeat until nothing changes.
  const isHeld = (id: string) => holds.get(id)?.held === true;
  const settle = () => {
    let changed = true;
    while (changed) {
      changed = false;
      for (const [id, ds] of deps) {
        if (isHeld(id)) continue;
        const ok = ds.filter((x) => isHeld(x.d)).sort((a, b) => b.c.area - a.c.area)[0];
        if (ok) { holds.set(id, { panel: id, held: true, how: ok.via === id ? "under" : "tuck", by: ok.d, via: ok.via }); changed = true; }
      }
    }
  };
  settle();

  // Report the panels that nothing holds, but not the ones that only wait on another loose panel or sit on one.
  const loose = p.panels.filter((x) => !isHeld(x.id));
  const looseSet = new Set(loose.map((x) => x.id));
  const ancestorLoose = (x: Panel) => { let q = x.parent; while (q) { if (looseSet.has(q)) return true; q = byId.get(q)?.parent; } return false; };
  for (const P of loose) {
    holds.set(P.id, { panel: P.id, held: false });
    if (ancestorLoose(P)) continue;
    if (deps.get(P.id)?.some((x) => looseSet.has(x.d))) continue;
    const S = subtree(P.id);
    const tuck = [...S].map((id) => byId.get(id)!).find((x) => x.role === "tuck");
    const name = P.label;
    if ((P.role === "lid" || P.role === "base") && tuck) {
      issues.push({
        severity: "error", code: "TUCK_NOT_ENGAGED", panels: [P.id, tuck.id],
        message: `${tuck.label} does not slide inside a wall once closed, so nothing holds ${name} shut.`,
        fix: `Put the tuck flap on the edge of ${name} opposite its fold, folded 90° so it goes down along the inside of a wall, one layer further in than that wall (layer 1, or 2 over glued flaps).`,
      });
    } else if (P.role === "lid") {
      issues.push({
        severity: "error", code: "LID_NOT_HELD", panels: [P.id],
        message: `Nothing holds ${name} shut: board springs back, so it will open on its own.`,
        fix: `Add a tuck flap on its free edge that slides inside a wall (${tuckSize(P)} mm deep, a little narrower than the edge), glue it shut with a flap, or close it under another panel.`,
      });
    } else if (P.role === "base") {
      issues.push({
        severity: "error", code: "BASE_NOT_HELD", panels: [P.id],
        message: `Nothing holds ${name} shut: it will drop open under the weight of what is inside.`,
        fix: "Glue it with a flap (glued crash-lock bottoms hold this way, the strongest), or give it a tuck flap that slides inside a wall and dust flaps under it, for light contents.",
      });
    } else if (P.role === "wall" || P.role === "header") {
      issues.push({
        severity: "error", code: "WALL_NOT_HELD", panels: [P.id],
        message: `${name} is not attached to the rest of the box once folded: nothing stops it falling open.`,
        fix: `Glue it: add a glue flap on ${P.parent ? "the wall next to it" : "a neighbour"} that sticks to it (glueTo), or one on ${name} that sticks to its neighbour.`,
      });
    } else {
      issues.push({
        severity: "warning", code: "FLAP_NOT_HELD", panels: [P.id],
        message: `${name} is not held once folded: it will spring back${P.role === "dust" ? " and push the lid up" : ""}.`,
        fix: P.role === "glue" ? `Say which panel it is glued to (glueTo).` : P.role === "dust" ? "Close a lid over it, or glue it." : "Glue it, tuck it under another panel, or leave it out.",
      });
    }
  }

  // How well does each tuck hold?
  for (const h of holds.values()) {
    if (h.how !== "tuck" || !h.via || !h.by) continue;
    const P = byId.get(h.panel)!, X = byId.get(h.via)!;
    if (P.role !== "lid" && P.role !== "base") continue;
    const c = deps.get(h.panel)!.find((x) => x.via === h.via && x.d === h.by)!.c;
    const G = geo.get(X.id)!;
    if (!X.hinge) continue;
    const ha = applyAffine(G.m, to3(X.hinge.a)), hb = applyAffine(G.m, to3(X.hinge.b));
    const h3 = norm3(sub3(hb, ha));
    const along: Vec2 = [dot3(h3, c.u), dot3(h3, c.v)];
    const n = geo.get(h.by)!.normal;
    const d3 = norm3(cross3(n, h3));
    const across: Vec2 = [dot3(d3, c.u), dot3(d3, c.v)];
    const depth = extent(c.polys, across);
    h.depth = Math.round(depth * 10) / 10;
    const wall = byId.get(h.by)!;
    const wallWidth = extent([proj(geo.get(h.by)!.pts, c.o, c.u, c.v)], along);
    const width = extent(c.polys, along);
    const shortAlready = X.role === "tuck" && hingeDepth(X) < 7;
    if (depth < TUCK_MIN - 0.05 && !shortAlready) {
      issues.push({
        severity: "warning", code: "TUCK_SHALLOW", panels: [X.id], value: depth,
        message: `${X.label} goes only ${depth.toFixed(1)} mm into ${wall.label}, too little to keep ${P.label} shut when the box is handled.`,
        fix: `Make it ${tuckSize(P)} mm deep.`,
      });
    }
    if (wallWidth > 0 && width < 0.6 * wallWidth) {
      issues.push({
        severity: "warning", code: "TUCK_NARROW", panels: [X.id], value: width,
        message: `${X.label} covers only ${Math.round((100 * width) / wallWidth)}% of the width of ${wall.label}: ${P.label} will twist and its corners lift.`,
        fix: `Make it nearly as wide as the edge it hangs from, leaving ${Math.max(0.5, Math.round(t * 15) / 10)} mm at each end.`,
      });
    }
  }

  // Lid pieces that sit over a base (telescope boxes).
  const caps: string[] = [];
  for (const piece of p.pieces) {
    const root = byId.get(piece.root);
    if (!piece.pose || !root || root.role !== "base") continue;
    const axis = geo.get(root.id)!.normal;
    const walls = p.panels.filter((x) => x.piece === piece.id && x.role === "wall");
    const others = p.panels.filter((x) => x.piece !== piece.id && x.role === "wall");
    let best = Infinity, gap = 0, found = 0, baseH = 0;
    for (const w of walls) {
      const W = geo.get(w.id)!;
      const [u, v] = basis(W.normal);
      const ax: Vec2 = [dot3(axis, u), dot3(axis, v)];
      let wallBest = 0, wallGap = 0;
      for (const o of others) {
        const O = geo.get(o.id)!;
        if (len3(cross3(W.normal, O.normal)) > 1e-3) continue;
        const dist = Math.abs(dot3(sub3(O.pts[0], W.pts[0]), W.normal));
        if (dist < 0.05 || dist > t + 10 + tol) continue;
        const polys = intersection(proj(W.pts, W.pts[0], u, v), proj(O.pts, W.pts[0], u, v)).filter((q) => area(q) > 0.05);
        if (!polys.length) continue;
        const dpt = extent(polys, ax);
        if (dpt > wallBest) { wallBest = dpt; wallGap = dist - t; baseH = Math.max(baseH, extent([proj(O.pts, W.pts[0], u, v)], ax)); }
      }
      if (wallBest > 0) { found++; if (wallBest < best) { best = wallBest; gap = wallGap; } else gap = Math.max(gap, wallGap); }
    }
    if (!walls.length) continue;
    if (!found) {
      issues.push({
        severity: "error", code: "LID_NOT_ON_BASE", panels: walls.map((x) => x.id),
        message: `${piece.label} does not fit over the walls of the base once put on.`,
        fix: "Make the lid one board thickness plus a little play (0.3 to 1 mm) bigger than the base on each side.",
      });
      continue;
    }
    const need = Math.min(baseH, Math.max(10, 0.2 * baseH));
    if (best < need - 0.05) {
      issues.push({
        severity: "warning", code: "LID_SHALLOW", panels: walls.map((x) => x.id), value: best,
        message: `${piece.label} goes only ${best.toFixed(1)} mm over the base: it will slide off when the box is tilted.`,
        fix: `Make the lid walls at least ${Math.ceil(need)} mm deep.`,
      });
    }
    if (gap > 2) {
      issues.push({
        severity: "warning", code: "LID_LOOSE", panels: walls.map((x) => x.id), value: gap,
        message: `${piece.label} has ${gap.toFixed(1)} mm of play on each side: it will rattle and fall off easily.`,
        fix: "Leave 0.3 to 1 mm of play between the lid and the base.",
      });
    }
    caps.push(`${piece.label} goes ${Math.round(best)} mm over the base`);
  }

  const all = [...holds.values()];
  const closures = all.filter((h) => { const x = byId.get(h.panel)!; return h.held && (x.role === "lid" || x.role === "base") && h.how !== "root"; });
  const parts = closures.map((h) => {
    const x = byId.get(h.panel)!;
    if (h.how === "tuck") return `${x.label}: ${label(h.via!).toLowerCase()} ${(h.depth ?? 0) >= 10 ? Math.round(h.depth ?? 0) : h.depth} mm inside ${label(h.by!)}`;
    if (h.how === "glue") return `${x.label}: glued`;
    return `${x.label}: under ${label(h.by!)}`;
  });
  parts.push(...caps);
  const others = all.filter((h) => h.held && h.how !== "root" && h.how !== "flat" && !closures.includes(h)).length;
  const looseFlaps = all.filter((h) => !h.held).length;
  const detail = [
    ...parts,
    others ? `${others} other fold${others === 1 ? "" : "s"} held by glue or by the panel over ${others === 1 ? "it" : "them"}` : "",
    looseFlaps ? `${looseFlaps} loose flap${looseFlaps === 1 ? "" : "s"}` : "",
  ].filter(Boolean).join("; ") || "nothing to hold";
  return { issues, holds: all, detail };
}

function tuckSize(lid: Panel): number {
  return Math.round(Math.max(10, Math.min(25, hingeDepth(lid) / 3)));
}
