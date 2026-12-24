export type Vec2 = [number, number];
export type Vec3 = [number, number, number];

export const EPS = 1e-6;

export const sub2 = (a: Vec2, b: Vec2): Vec2 => [a[0] - b[0], a[1] - b[1]];
export const add2 = (a: Vec2, b: Vec2): Vec2 => [a[0] + b[0], a[1] + b[1]];
export const scale2 = (a: Vec2, s: number): Vec2 => [a[0] * s, a[1] * s];
export const dot2 = (a: Vec2, b: Vec2) => a[0] * b[0] + a[1] * b[1];
export const cross2 = (a: Vec2, b: Vec2) => a[0] * b[1] - a[1] * b[0];
export const len2 = (a: Vec2) => Math.hypot(a[0], a[1]);
export const dist2 = (a: Vec2, b: Vec2) => len2(sub2(a, b));
export const norm2 = (a: Vec2): Vec2 => {
  const l = len2(a);
  return l < EPS ? [0, 0] : [a[0] / l, a[1] / l];
};

export const sub3 = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const add3 = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const scale3 = (a: Vec3, s: number): Vec3 => [a[0] * s, a[1] * s, a[2] * s];
export const dot3 = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross3 = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const len3 = (a: Vec3) => Math.hypot(a[0], a[1], a[2]);
export const dist3 = (a: Vec3, b: Vec3) => len3(sub3(a, b));
export const norm3 = (a: Vec3): Vec3 => {
  const l = len3(a);
  return l < EPS ? [0, 0, 0] : [a[0] / l, a[1] / l, a[2] / l];
};

/** Column-major-free 4x4 affine matrix stored as row-major 3x4 (rotation + translation). */
export interface Affine {
  r: [number, number, number, number, number, number, number, number, number];
  t: Vec3;
}

export const IDENTITY: Affine = { r: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] };

export function applyAffine(m: Affine, p: Vec3): Vec3 {
  const r = m.r;
  return [
    r[0] * p[0] + r[1] * p[1] + r[2] * p[2] + m.t[0],
    r[3] * p[0] + r[4] * p[1] + r[5] * p[2] + m.t[1],
    r[6] * p[0] + r[7] * p[1] + r[8] * p[2] + m.t[2],
  ];
}

export function applyRot(m: Affine, v: Vec3): Vec3 {
  const r = m.r;
  return [
    r[0] * v[0] + r[1] * v[1] + r[2] * v[2],
    r[3] * v[0] + r[4] * v[1] + r[5] * v[2],
    r[6] * v[0] + r[7] * v[1] + r[8] * v[2],
  ];
}

/** a ∘ b : apply b first, then a. */
export function compose(a: Affine, b: Affine): Affine {
  const A = a.r, B = b.r;
  const r: Affine["r"] = [
    A[0] * B[0] + A[1] * B[3] + A[2] * B[6], A[0] * B[1] + A[1] * B[4] + A[2] * B[7], A[0] * B[2] + A[1] * B[5] + A[2] * B[8],
    A[3] * B[0] + A[4] * B[3] + A[5] * B[6], A[3] * B[1] + A[4] * B[4] + A[5] * B[7], A[3] * B[2] + A[4] * B[5] + A[5] * B[8],
    A[6] * B[0] + A[7] * B[3] + A[8] * B[6], A[6] * B[1] + A[7] * B[4] + A[8] * B[7], A[6] * B[2] + A[7] * B[5] + A[8] * B[8],
  ];
  return { r, t: applyAffine(a, b.t) };
}

/** Rotation by `angle` (radians, right-hand rule) about the axis through `p` with direction `u`. */
export function rotationAbout(p: Vec3, u: Vec3, angle: number): Affine {
  const [x, y, z] = norm3(u);
  const c = Math.cos(angle), s = Math.sin(angle), C = 1 - c;
  const r: Affine["r"] = [
    c + x * x * C, x * y * C - z * s, x * z * C + y * s,
    y * x * C + z * s, c + y * y * C, y * z * C - x * s,
    z * x * C - y * s, z * y * C + x * s, c + z * z * C,
  ];
  const rp = applyAffine({ r, t: [0, 0, 0] }, p);
  return { r, t: sub3(p, rp) };
}

export function translation(t: Vec3): Affine {
  return { r: [1, 0, 0, 0, 1, 0, 0, 0, 1], t };
}

export const to3 = (p: Vec2, z = 0): Vec3 => [p[0], p[1], z];
