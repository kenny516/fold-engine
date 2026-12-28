import polygonClipping from "polygon-clipping";
import earcut from "earcut";
import { Vec2, Vec3, EPS, sub2, add2, scale2, cross2, dot2, len2, norm2, dist2 } from "./vec.js";

export function signedArea(poly: Vec2[]): number {
  let a = 0;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a / 2;
}

export const area = (poly: Vec2[]) => Math.abs(signedArea(poly));

export function ensureCCW(poly: Vec2[]): Vec2[] {
  return signedArea(poly) < 0 ? [...poly].reverse() : poly;
}

export function centroid(poly: Vec2[]): Vec2 {
  let cx = 0, cy = 0, a = 0;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    const f = p[0] * q[1] - q[0] * p[1];
    cx += (p[0] + q[0]) * f;
    cy += (p[1] + q[1]) * f;
    a += f;
  }
  if (Math.abs(a) < EPS) {
    const s = poly.reduce((acc, p) => add2(acc, p), [0, 0] as Vec2);
    return scale2(s, 1 / poly.length);
  }
  return [cx / (3 * a), cy / (3 * a)];
}

export function bbox2(points: Vec2[]) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of points) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return { minX, minY, maxX, maxY, w: maxX - minX, h: maxY - minY };
}

export function distPointSegment(p: Vec2, a: Vec2, b: Vec2): number {
  const ab = sub2(b, a);
  const l2 = dot2(ab, ab);
  if (l2 < EPS) return dist2(p, a);
  const t = Math.max(0, Math.min(1, dot2(sub2(p, a), ab) / l2));
  return dist2(p, add2(a, scale2(ab, t)));
}

/** True when segment [a,b] lies along one edge of the polygon (within tol). */
export function segmentOnBoundary(poly: Vec2[], a: Vec2, b: Vec2, tol = 1e-3): boolean {
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    if (distPointSegment(a, p, q) < tol && distPointSegment(b, p, q) < tol) return true;
  }
  return false;
}

export function isConvex(poly: Vec2[]): boolean {
  let sign = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], c = poly[(i + 2) % poly.length];
    const z = cross2(sub2(b, a), sub2(c, b));
    if (Math.abs(z) < 1e-9) continue;
    if (sign === 0) sign = Math.sign(z);
    else if (Math.sign(z) !== sign) return false;
  }
  return true;
}

export function isSimple(poly: Vec2[]): boolean {
  const n = poly.length;
  for (let i = 0; i < n; i++) {
    const a = poly[i], b = poly[(i + 1) % n];
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      const c = poly[j], d = poly[(j + 1) % n];
      if (segmentsCross(a, b, c, d)) return false;
    }
  }
  return true;
}

function segmentsCross(a: Vec2, b: Vec2, c: Vec2, d: Vec2): boolean {
  const d1 = cross2(sub2(b, a), sub2(c, a));
  const d2 = cross2(sub2(b, a), sub2(d, a));
  const d3 = cross2(sub2(d, c), sub2(a, c));
  const d4 = cross2(sub2(d, c), sub2(b, c));
  return d1 * d2 < -1e-9 && d3 * d4 < -1e-9;
}

/** Inset a polygon by d (convex: exact offset; otherwise scaled toward the centroid). */
export function inset(poly: Vec2[], d: number): Vec2[] {
  const p = ensureCCW(removeDuplicates(poly));
  if (!isConvex(p)) {
    const c = centroid(p);
    const r = Math.max(...p.map((q) => dist2(q, c)));
    const s = Math.max(0, 1 - d / Math.max(r, EPS));
    return p.map((q) => add2(c, scale2(sub2(q, c), s)));
  }
  const n = p.length;
  const lines: { o: Vec2; u: Vec2 }[] = [];
  for (let i = 0; i < n; i++) {
    const a = p[i], b = p[(i + 1) % n];
    const u = norm2(sub2(b, a));
    const inward: Vec2 = [-u[1], u[0]]; // left normal for CCW polygon
    lines.push({ o: add2(a, scale2(inward, d)), u });
  }
  const out: Vec2[] = [];
  for (let i = 0; i < n; i++) {
    const L1 = lines[(i - 1 + n) % n], L2 = lines[i];
    const den = cross2(L1.u, L2.u);
    if (Math.abs(den) < 1e-9) {
      out.push(L2.o);
      continue;
    }
    const t = cross2(sub2(L2.o, L1.o), L2.u) / den;
    out.push(add2(L1.o, scale2(L1.u, t)));
  }
  return signedArea(out) > 0 ? out : [];
}

export function removeDuplicates(poly: Vec2[], tol = 1e-7): Vec2[] {
  const out: Vec2[] = [];
  for (const p of poly) {
    if (out.length && dist2(out[out.length - 1], p) < tol) continue;
    out.push(p);
  }
  if (out.length > 1 && dist2(out[0], out[out.length - 1]) < tol) out.pop();
  return out;
}

type Ring = [number, number][];
const snap = (v: number) => Math.round(v * 1e5) / 1e5;
const toGeom = (poly: Vec2[]): Ring[][] => {
  const r = poly.map((p) => [snap(p[0]), snap(p[1])] as [number, number]);
  return [[[...r, r[0]]]];
};

function multiArea(mp: polygonClipping.MultiPolygon): number {
  let a = 0;
  for (const polyg of mp) {
    polyg.forEach((ring, i) => {
      const r = ring.slice(0, -1) as Vec2[];
      a += (i === 0 ? 1 : -1) * area(r);
    });
  }
  return a;
}

export function intersectionArea(a: Vec2[], b: Vec2[]): number {
  try {
    return multiArea(polygonClipping.intersection(toGeom(a) as any, toGeom(b) as any));
  } catch {
    return 0;
  }
}

/** Outer rings of the intersection of two polygons (holes ignored). */
export function intersection(a: Vec2[], b: Vec2[]): Vec2[][] {
  try {
    return polygonClipping.intersection(toGeom(a) as any, toGeom(b) as any).map((pg) => pg[0].slice(0, -1) as Vec2[]);
  } catch {
    return [];
  }
}

export function differenceArea(a: Vec2[], b: Vec2[]): number {
  try {
    return multiArea(polygonClipping.difference(toGeom(a) as any, toGeom(b) as any));
  } catch {
    return area(a);
  }
}

export function unionArea(polys: Vec2[][]): number {
  if (!polys.length) return 0;
  try {
    const [first, ...rest] = polys.map(toGeom);
    return multiArea(polygonClipping.union(first as any, ...(rest as any)));
  } catch {
    return polys.reduce((s, p) => s + area(p), 0);
  }
}

/** Triangulate a planar polygon (2D) into index triples. */
export function triangulate(poly: Vec2[]): number[] {
  return earcut(poly.flat());
}

/** Append arc points around center c from angle a0 to a1 (radians), excluding the start point. */
export function arc(c: Vec2, r: number, a0: number, a1: number, segments = 8): Vec2[] {
  const pts: Vec2[] = [];
  for (let i = 1; i <= segments; i++) {
    const a = a0 + ((a1 - a0) * i) / segments;
    pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]);
  }
  return pts;
}

export function polygonPerimeter(poly: Vec2[]): number {
  let s = 0;
  for (let i = 0; i < poly.length; i++) s += dist2(poly[i], poly[(i + 1) % poly.length]);
  return s;
}

export { len2 };
export type { Vec3 };
