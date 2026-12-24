import { Affine, IDENTITY, Vec2, Vec3, applyAffine, applyRot, compose, rotationAbout, translation, to3, cross2, sub2 } from "./geometry/vec.js";
import type { Pattern, Panel, Piece } from "./pattern.js";

/** Progress of each fold (0 = flat, 1 = folded) and of each piece pose (0 = where it was folded, 1 = assembled). */
export interface FoldState {
  fold: (panel: Panel) => number;
  pose: (piece: Piece) => number;
}

export const FLAT: FoldState = { fold: () => 0, pose: () => 0 };
export const FOLDED: FoldState = { fold: () => 1, pose: () => 0 };
export const ASSEMBLED: FoldState = { fold: () => 1, pose: () => 1 };

/** Panels ordered so that every parent comes before its children. */
export function topoOrder(p: Pattern): Panel[] {
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const out: Panel[] = [];
  const seen = new Set<string>();
  const visit = (panel: Panel, stack: Set<string>) => {
    if (seen.has(panel.id)) return;
    if (stack.has(panel.id)) throw new Error(`Fold tree has a cycle at panel "${panel.id}"`);
    stack.add(panel.id);
    if (panel.parent) {
      const parent = byId.get(panel.parent);
      if (!parent) throw new Error(`Panel "${panel.id}" folds from unknown panel "${panel.parent}"`);
      visit(parent, stack);
    }
    seen.add(panel.id);
    out.push(panel);
  };
  for (const panel of p.panels) visit(panel, new Set());
  return out;
}

/** Signed rotation (radians) that folds `panel` by `deg` away from the printed face (+Z). */
export function hingeRotation(panel: Panel, deg: number): Affine {
  if (!panel.hinge || !deg) return IDENTITY;
  const { a, b } = panel.hinge;
  const c = panelCentroid(panel.outline);
  const side = cross2(sub2(b, a), sub2(c, a));
  const theta = (-Math.sign(side) * deg * Math.PI) / 180;
  return rotationAbout(to3(a), [b[0] - a[0], b[1] - a[1], 0], theta);
}

function panelCentroid(poly: Vec2[]): Vec2 {
  let x = 0, y = 0;
  for (const p of poly) { x += p[0]; y += p[1]; }
  return [x / poly.length, y / poly.length];
}

export function posePiece(piece: Piece, s: number): Affine {
  const pose = piece.pose;
  if (!pose || s <= 0) return IDENTITY;
  const tr = pose.translate;
  if (pose.approach) {
    // move (and turn) to a point offset by `approach`, then slide straight in
    const k = 0.6;
    const a: Vec3 = [tr[0] + pose.approach[0], tr[1] + pose.approach[1], tr[2] + pose.approach[2]];
    if (s < k) {
      const q = smooth(s / k);
      const rot = rotationAbout(pose.pivot, pose.axis, (q * pose.angle * Math.PI) / 180);
      const lift = (pose.lift ?? 0) * Math.sin(Math.PI * q);
      return compose(translation([a[0] * q, a[1] * q, a[2] * q - lift]), rot);
    }
    const q = smooth((s - k) / (1 - k));
    const rot = rotationAbout(pose.pivot, pose.axis, (pose.angle * Math.PI) / 180);
    return compose(translation([a[0] + (tr[0] - a[0]) * q, a[1] + (tr[1] - a[1]) * q, a[2] + (tr[2] - a[2]) * q]), rot);
  }
  const rot = rotationAbout(pose.pivot, pose.axis, (s * pose.angle * Math.PI) / 180);
  const lift = (pose.lift ?? 0) * Math.sin(Math.PI * s);
  return compose(translation([tr[0] * s, tr[1] * s, tr[2] * s - lift]), rot);
}

const smooth = (x: number) => x * x * (3 - 2 * x);

/** World transform (pattern frame: sheet in z = 0, printed face toward +Z, folds go toward -Z) of every panel. */
export function transforms(p: Pattern, state: FoldState = ASSEMBLED): Map<string, Affine> {
  const local = new Map<string, Affine>();
  for (const panel of topoOrder(p)) {
    if (!panel.parent) {
      local.set(panel.id, IDENTITY);
      continue;
    }
    const parentT = local.get(panel.parent)!;
    const deg = (panel.angle ?? 0) * clamp01(state.fold(panel));
    local.set(panel.id, compose(parentT, hingeRotation(panel, deg)));
  }
  const pieces = new Map(p.pieces.map((x) => [x.id, x]));
  const out = new Map<string, Affine>();
  for (const panel of p.panels) {
    const piece = pieces.get(panel.piece);
    const pose = piece ? posePiece(piece, clamp01(state.pose(piece))) : IDENTITY;
    out.set(panel.id, compose(pose, local.get(panel.id)!));
  }
  return out;
}

export function foldedPolygon(panel: Panel, t: Affine): Vec3[] {
  return panel.outline.map((q) => applyAffine(t, to3(q)));
}

/** Unit normal of the printed face once folded. */
export function printedNormal(t: Affine): Vec3 {
  return applyRot(t, [0, 0, 1]);
}

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

/** Per-step progress for an animation timeline value u in [0, steps]. */
export function stepState(p: Pattern, u: number, ease: (x: number) => number = (x) => x): FoldState {
  const prog = (step: number | undefined) => ease(clamp01(u - ((step ?? 1) - 1)));
  return {
    fold: (panel) => prog(panel.step),
    pose: (piece) => (piece.pose ? prog(piece.poseStep ?? p.steps.length) : 0),
  };
}
