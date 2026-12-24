import { Affine, IDENTITY, Vec3, compose, rotationAbout, cross3, norm3, len3 } from "../geometry/vec.js";
import type { Pattern } from "../pattern.js";
import type { Motion } from "./types.js";

/**
 * World transform of every panel of a pop-up card open at `opening` degrees (0 = closed, 180 = flat).
 * Frame: page 1 stays in z = 0, the printed face (inside of the card) toward +z.
 */
export function cardTransforms(p: Pattern, opening: number): Map<string, Affine> {
  const data = p.card;
  if (!data) throw new Error("This pattern is not a pop-up card.");
  const theta = Math.max(0, Math.min(180, opening));
  const phi = ((180 - theta) * Math.PI) / 180;
  const out = new Map<string, Affine>();
  const page2 = rotationAbout([0, 0, 0], [1, 0, 0], phi);
  const visit = (id: string, stack: Set<string> = new Set()): Affine => {
    const done = out.get(id);
    if (done) return done;
    if (stack.has(id)) throw new Error(`Card motion loops at ${id}`);
    stack.add(id);
    const m: Motion | undefined = data.motions[id];
    let t: Affine = IDENTITY;
    if (!m || m.kind === "base") t = IDENTITY;
    else if (m.kind === "turn") {
      const parent = m.parent ? visit(m.parent, stack) : IDENTITY;
      t = compose(parent, rotationAbout([0, m.axisY, 0], [1, 0, 0], m.k * phi));
    } else t = vfoldTransform(m, phi, page2);
    out.set(id, t);
    return t;
  };
  for (const panel of p.panels) visit(panel.id);
  return out;
}

/** Frame from three column vectors (images of local x, y, z) and the image of the local point `origin`. */
function frame(ex: Vec3, ey: Vec3, ez: Vec3, at: Vec3, origin: [number, number]): Affine {
  const r: Affine["r"] = [ex[0], ey[0], ez[0], ex[1], ey[1], ez[1], ex[2], ey[2], ez[2]];
  const ro: Vec3 = [r[0] * origin[0] + r[1] * origin[1], r[3] * origin[0] + r[4] * origin[1], r[6] * origin[0] + r[7] * origin[1]];
  return { r, t: [at[0] - ro[0], at[1] - ro[1], at[2] - ro[2]] };
}

/** Direction of the centre fold of a V-fold: perpendicular to both glue lines (spherical linkage), leaning toward x = 0 as the card closes. */
export function ridgeDirection(alphaDeg: number, phi: number): Vec3 {
  const a = (alphaDeg * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a);
  const g1: Vec3 = [c, -s, 0];
  const g2: Vec3 = [c, s * Math.cos(phi), s * Math.sin(phi)];
  const r = cross3(g1, g2);
  if (len3(r) < 1e-9) return [-s, -c, 0];
  return norm3(r);
}

function vfoldTransform(m: Extract<Motion, { kind: "vfold" }>, phi: number, page2: Affine): Affine {
  const a = (m.angle * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a);
  const O: Vec3 = [m.at, 0, 0];
  const g1: Vec3 = [c, -s, 0];
  const g2: Vec3 = [c, s * Math.cos(phi), s * Math.sin(phi)];
  const r = ridgeDirection(m.angle, phi);
  const neg = (v: Vec3): Vec3 => [-v[0], -v[1], -v[2]];
  switch (m.part) {
    case "right":
      return frame(g1, r, cross3(g1, r), O, m.origin);
    case "left": {
      const ex = neg(g2);
      return frame(ex, r, cross3(ex, r), O, m.origin);
    }
    case "tab-right": {
      // glued flat on page 1, folded under the piece (toward the inside of the V)
      const w1: Vec3 = [s, c, 0];
      const ey = neg(w1);
      return frame(g1, ey, cross3(g1, ey), O, m.origin);
    }
    case "tab-left": {
      const g2f: Vec3 = [c, s, 0], w2f: Vec3 = [s, -c, 0];
      const ex = neg(g2f), ey = neg(w2f);
      return compose(page2, frame(ex, ey, cross3(ex, ey), O, m.origin));
    }
  }
}
