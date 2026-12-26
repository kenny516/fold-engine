// What a viewer needs to make each assembly step readable: which way every fold goes, and which flaps go inside.
// Pure geometry (no three.js), shared by the site, the MCP preview and the written guide.
import { Affine, Vec2, Vec3, applyAffine, applyRot, dot3, sub3, to3, cross2, sub2, len2 } from "./geometry/vec.js";
import { centroid } from "./geometry/polygon.js";
import { transforms, stepState } from "./fold.js";
import type { Pattern, Panel } from "./pattern.js";

/** Path (pattern frame, mm) that a point just off the outside face of a folding panel follows during its step. */
export interface FoldArrow {
  panel: string;
  path: Vec3[];
  /** Size of the panel across its fold line (mm), to scale the arrow. */
  reach: number;
  /** "slide": a whole piece moving into place (its arrow runs through other pieces, so viewers draw it on top). */
  kind: "fold" | "slide";
}

/** `panel` ends up just inside `into` (between it and the middle of the box), so `into` hides it. */
export interface Tuck { panel: string; into: string }
/** `panel` closes on the outside of `over`. */
export interface Cover { panel: string; over: string }

export interface StepCue {
  n: number;
  arrows: FoldArrow[];
  tucks: Tuck[];
  covers: Cover[];
  /** Panels to show see-through during the step (a whole piece another piece slides into). */
  ghost: string[];
  /** Panels hidden behind a wall at the end of the step (tuck flaps), to draw through that wall. */
  xray: string[];
}

const SAMPLES = 28;

function invPoint(t: Affine, p: Vec3): Vec3 {
  const d = sub3(p, t.t), r = t.r;
  return [r[0] * d[0] + r[3] * d[1] + r[6] * d[2], r[1] * d[0] + r[4] * d[1] + r[7] * d[2], r[2] * d[0] + r[5] * d[1] + r[8] * d[2]];
}

function inside(poly: Vec2[], q: Vec2): boolean {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a[1] > q[1]) !== (b[1] > q[1]) && q[0] < ((b[0] - a[0]) * (q[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}

const same = (a: Affine, b: Affine) => a.r.every((x, i) => Math.abs(x - b.r[i]) < 1e-6) && a.t.every((x, i) => Math.abs(x - b.t[i]) < 1e-4);

/**
 * Point that the fold arrow follows: on the panel, about three quarters of the way out from the fold line,
 * lifted just off its printed (outside) face. It turns with the panel, so the arrow hugs the panel's path and ends
 * just outside where the panel lands, pointing the way it moves.
 */
function guidePoint(panel: Panel, lift: number, T: number): { at: Vec3; reach: number } | null {
  if (!panel.hinge) return null;
  const { a, b } = panel.hinge;
  const ax = sub2(b, a);
  const L = len2(ax);
  if (L < 1e-6) return null;
  const c = centroid(panel.outline);
  const side = Math.sign(cross2(ax, sub2(c, a))) || 1;
  // unit normal to the hinge, in the sheet, toward the panel
  const n: Vec2 = [(-ax[1] / L) * side, (ax[0] / L) * side];
  let reach = 0;
  for (const q of panel.outline) reach = Math.max(reach, (q[0] - a[0]) * n[0] + (q[1] - a[1]) * n[1]);
  if (reach < 1e-3) return null;
  // along the fold line, the middle of the panel's own extent (a tapered flap is narrower than its hinge)
  const u: Vec2 = [ax[0] / L, ax[1] / L];
  let lo = Infinity, hi = -Infinity;
  for (const q of panel.outline) { const t = (q[0] - a[0]) * u[0] + (q[1] - a[1]) * u[1]; lo = Math.min(lo, t); hi = Math.max(hi, t); }
  const along = (lo + hi) / 2, out = reach * 0.72;
  const z = -(panel.layer ?? 0) * T * 1.02 + Math.max(lift, reach * 0.07);
  return { at: [a[0] + u[0] * along + n[0] * out, a[1] + u[1] * along + n[1] * out, z], reach };
}

/** Readability cues for every step of a box pattern. */
export function stepCues(p: Pattern): StepCue[] {
  const T = p.material.thickness;
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const centers = new Map(p.panels.map((x) => [x.id, centroid(x.outline)]));
  const mid = (x: Panel) => -((x.layer ?? 0) * T * 1.02) - T / 2;
  return p.steps.map((st) => {
    const n = st.n;
    const before = transforms(p, stepState(p, n - 1));
    const after = transforms(p, stepState(p, n));
    const moved = new Set(p.panels.filter((x) => !same(before.get(x.id)!, after.get(x.id)!)).map((x) => x.id));

    // fold arrows: panels hinged in this step whose parent holds still
    const arrows: FoldArrow[] = [];
    const folding = p.panels.filter((x) => x.parent && (x.step ?? 1) === n && x.angle);
    for (const x of folding) {
      const parent = byId.get(x.parent!);
      if (parent && parent.parent && (parent.step ?? 1) === n && parent.angle) continue;
      const tip = guidePoint(x, 2.5, T);
      if (!tip) continue;
      const path: Vec3[] = [];
      for (let i = 0; i <= SAMPLES; i++) {
        const t = transforms(p, stepState(p, n - 1 + i / SAMPLES)).get(x.id)!;
        path.push(applyAffine(t, tip.at));
      }
      arrows.push({ panel: x.id, path, reach: tip.reach, kind: "fold" });
    }
    // whole pieces that slide into place (lid on, drawer in): arrow along the last, straight part of the move
    for (const piece of p.pieces) {
      if (!piece.pose?.approach || (piece.poseStep ?? p.steps.length) !== n) continue;
      const root = byId.get(piece.root);
      if (!root) continue;
      const c = to3(centers.get(root.id)!);
      const path: Vec3[] = [];
      for (let i = 0; i <= SAMPLES; i++) {
        const u = n - 1 + 0.6 + (0.4 * i) / SAMPLES;
        path.push(applyAffine(transforms(p, stepState(p, u)).get(root.id)!, c));
      }
      const ax = piece.pose.approach;
      arrows.push({ panel: root.id, path, reach: Math.hypot(ax[0], ax[1], ax[2]), kind: "slide" });
    }

    // which moved panel ends up against which still one, and on which side
    const tucks: Tuck[] = [], covers: Cover[] = [];
    const ghost = new Set<string>();
    const xray = new Set<string>();
    if (moved.size && moved.size < p.panels.length) {
      const midPoint = (x: Panel) => applyAffine(after.get(x.id)!, [...centers.get(x.id)!, mid(x)] as Vec3);
      const normal = (x: Panel) => applyRot(after.get(x.id)!, [0, 0, 1]);
      const pts = p.panels.map(midPoint);
      const lo = [0, 1, 2].map((k) => Math.min(...pts.map((q) => q[k]))), hi = [0, 1, 2].map((k) => Math.max(...pts.map((q) => q[k])));
      const C: Vec3 = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2];
      for (const xid of moved) {
        const X = byId.get(xid)!;
        const nX = normal(X), cX = midPoint(X);
        const cx = centers.get(xid)!;
        const samples: Vec2[] = [cx, ...X.outline.map((q) => [cx[0] + (q[0] - cx[0]) * 0.6, cx[1] + (q[1] - cx[1]) * 0.6] as Vec2)];
        for (const Y of p.panels) {
          if (moved.has(Y.id)) continue;
          const nY = normal(Y);
          if (Math.abs(dot3(nX, nY)) < 0.985) continue;
          const cY = midPoint(Y);
          const gap = dot3(sub3(cX, cY), nY);
          if (Math.abs(gap) > 3 * T + 0.8) continue;
          const tY = after.get(Y.id)!, tX = after.get(xid)!;
          let hits = 0;
          for (const s of samples) {
            const w = applyAffine(tX, [s[0], s[1], mid(X)]);
            const q = invPoint(tY, w);
            if (inside(Y.outline, [q[0], q[1]])) hits++;
          }
          if (hits / samples.length < 0.3) continue;
          const toCenter = dot3(sub3(C, cY), nY);
          const xInside = Math.sign(gap) === Math.sign(toCenter) || Math.abs(gap) < 1e-6;
          const otherPiece = X.piece !== Y.piece;
          if (xInside) {
            tucks.push({ panel: xid, into: Y.id });
            // a tuck flap disappears behind the wall it slides along: viewers draw it through that wall (x-ray)
            if (X.role === "tuck") xray.add(xid);
            if (otherPiece) for (const z of p.panels) if (z.piece === Y.piece) ghost.add(z.id);
          } else {
            covers.push({ panel: xid, over: Y.id });
            if (otherPiece) for (const z of p.panels) if (z.piece === X.piece) ghost.add(z.id);
          }
        }
      }
    }
    return { n, arrows, tucks, covers, ghost: [...ghost], xray: [...xray] };
  });
}
