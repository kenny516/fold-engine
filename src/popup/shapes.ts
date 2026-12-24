import polygonClipping from "polygon-clipping";
import type { Vec2 } from "../geometry/vec.js";

/** Smallest stretch of fold left on each side of a roof, mm, so the block's top stays attached. */
export const ROOF_MARGIN = 4;

const r2 = (x: number) => Math.round(x * 100) / 100;
const P = (u: number, v: number): Vec2 => [r2(u), r2(v)];

/**
 * Roof outline above a block's top edge, in face coordinates: u across the face (0 to w), v up from the top fold.
 * Returned left to right, starting and ending at v = 0. Empty for a flat roof.
 */
export function roofPoints(shape: string, w: number, r: number, custom?: Vec2[]): Vec2[] {
  const m = Math.max(ROOF_MARGIN, w * 0.06);
  const L = m, R = w - m, span = R - L, c = w / 2;
  if (r <= 0.5 || span < 4) return [];
  switch (shape) {
    case "gable":
      return [P(L, 0), P(c, r), P(R, 0)];
    case "arch": {
      const pts: Vec2[] = [P(L, 0)];
      const rx = span / 2;
      for (let i = 1; i < 20; i++) {
        const a = Math.PI - (Math.PI * i) / 20;
        pts.push(P(c + rx * Math.cos(a), r * Math.sin(a)));
      }
      pts.push(P(R, 0));
      return pts;
    }
    case "tiers": {
      const h = r / 3;
      const w1 = span, w2 = span * 0.68, w3 = span * 0.36;
      return [P(c - w1 / 2, 0), P(c - w1 / 2, h), P(c - w2 / 2, h), P(c - w2 / 2, 2 * h), P(c - w3 / 2, 2 * h), P(c - w3 / 2, 3 * h),
        P(c + w3 / 2, 3 * h), P(c + w3 / 2, 2 * h), P(c + w2 / 2, 2 * h), P(c + w2 / 2, h), P(c + w1 / 2, h), P(c + w1 / 2, 0)];
    }
    case "spire": {
      const tw = Math.max(5, span * 0.42), shoulder = r * 0.42;
      return [P(c - tw / 2, 0), P(c - tw / 2, shoulder), P(c, r), P(c + tw / 2, shoulder), P(c + tw / 2, 0)];
    }
    case "crenels": {
      const base = r * 0.45;
      const n = Math.max(3, Math.round(span / 9) | 1);
      const tooth = span / n;
      const pts: Vec2[] = [P(L, 0)];
      for (let i = 0; i < n; i++) {
        const u0 = L + i * tooth, u1 = u0 + tooth;
        const up = i % 2 === 0;
        pts.push(P(u0, up ? r : base), P(u1, up ? r : base));
      }
      pts.push(P(R, 0));
      return pts;
    }
    case "sawtooth": {
      const n = Math.max(2, Math.round(span / 14));
      const tooth = span / n;
      const pts: Vec2[] = [P(L, 0)];
      for (let i = 0; i < n; i++) {
        const u0 = L + i * tooth;
        pts.push(P(u0, r), P(u0 + tooth, r * 0.25));
      }
      pts.push(P(R, 0));
      return pts;
    }
    case "custom":
      return (custom ?? []).map((q) => P(q[0], q[1]));
    default:
      return [];
  }
}

/** Default roof height for a block: as tall as the space above its top allows, capped by its width. */
export function autoRoof(shape: string, w: number, depth: number): number {
  if (shape === "flat" || shape === "custom") return 0;
  const room = depth - 3;
  const want = shape === "spire" ? w * 0.9 : shape === "crenels" ? Math.min(9, w * 0.25) : shape === "sawtooth" ? w * 0.22 : shape === "tiers" ? w * 0.45 : w * 0.38;
  return r2(Math.max(0, Math.min(room, want)));
}

function rect(u0: number, v0: number, u1: number, v1: number): Vec2[] {
  return [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)];
}

function archedRect(u0: number, v0: number, u1: number, v1: number): Vec2[] {
  const w = u1 - u0, rr = w / 2;
  const top = v1 - rr;
  if (top <= v0 + 0.5) return rect(u0, v0, u1, v1);
  const pts: Vec2[] = [P(u0, v0), P(u1, v0), P(u1, top)];
  for (let i = 1; i < 10; i++) {
    const a = (Math.PI * i) / 10;
    pts.push(P(u0 + rr + rr * Math.cos(a), top + rr * Math.sin(a)));
  }
  pts.push(P(u0, top));
  return pts;
}

function circle(cu: number, cv: number, rr: number, n = 18): Vec2[] {
  const pts: Vec2[] = [];
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n;
    pts.push(P(cu + rr * Math.cos(a), cv + rr * Math.sin(a)));
  }
  return pts;
}

/** Window and door openings in a front face of width w and height h, in face coordinates (v up from the bottom fold). */
export function faceOpenings(w: number, h: number, opts: { windows?: { rows: number; cols: number; shape?: string }; door?: boolean }): Vec2[][] {
  const out: Vec2[][] = [];
  const side = Math.max(3, w * 0.14), topM = Math.max(3, h * 0.08);
  let bottom = Math.max(3, h * 0.08);
  let doorTop = 0;
  if (opts.door) {
    const dw = Math.min(Math.max(6, w * 0.24), w - 2 * side);
    const dh = Math.min(h * 0.32, 22);
    if (dw >= 4 && dh >= 6) {
      const u0 = (w - dw) / 2;
      out.push(archedRect(u0, 2, u0 + dw, 2 + dh));
      doorTop = 2 + dh;
      bottom = doorTop + Math.max(3, h * 0.06);
    }
  }
  const win = opts.windows;
  if (win && win.rows > 0 && win.cols > 0) {
    const cellW = (w - 2 * side) / win.cols;
    const cellH = (h - bottom - topM) / win.rows;
    const ww = Math.min(cellW * 0.58, cellW - 2.5), wh = Math.min(cellH * 0.62, cellH - 2.5);
    if (ww >= 2 && wh >= 2) {
      for (let i = 0; i < win.rows; i++) {
        for (let j = 0; j < win.cols; j++) {
          const cu = side + cellW * (j + 0.5), cv = bottom + cellH * (i + 0.5);
          if (win.shape === "round") out.push(circle(cu, cv, Math.min(ww, wh) / 2));
          else if (win.shape === "arched") out.push(archedRect(cu - ww / 2, cv - wh / 2, cu + ww / 2, cv + wh / 2));
          else out.push(rect(cu - ww / 2, cv - wh / 2, cu + ww / 2, cv + wh / 2));
        }
      }
    }
  }
  return out;
}

/** Outline from its right side (from the base going up to the top point on x = 0), mirrored to the left. */
function mirrored(base: number, right: Vec2[]): Vec2[] {
  const top = right[right.length - 1];
  const left = right.slice(0, -1).reverse().map(([x, y]) => P(-x, y));
  return [P(-base, 0), P(base, 0), ...right.slice(0, -1), P(0, top[1]), ...left];
}

function fir(cx: number, half: number, y0: number, top: number, trunk: number, ground: number, tiers = 4): Vec2[] {
  const right: Vec2[] = [P(cx + trunk / 2, 0.5), P(cx + trunk / 2, y0)];
  const span = top - y0;
  for (let i = 0; i < tiers; i++) {
    const yb = y0 + (span * 0.86 * i) / tiers;
    const w = half * (1 - (0.62 * i) / tiers);
    right.push(P(cx + w, yb));
    if (i < tiers - 1) {
      const nextW = half * (1 - (0.62 * (i + 1)) / tiers);
      right.push(P(cx + nextW * 0.42, y0 + (span * 0.86 * (i + 1)) / tiers));
    }
  }
  right.push(P(cx, top));
  const left = right.slice(0, -1).reverse().map(([x, y]) => P(2 * cx - x, y));
  return [...right, ...left];
}

function mound(W: number, g: number): Vec2[] {
  const pts: Vec2[] = [P(-W, 0), P(W, 0)];
  for (let i = 0; i <= 16; i++) {
    const x = W - (2 * W * i) / 16;
    pts.push(P(x, g * (0.35 + 0.65 * Math.sin((Math.PI * i) / 16))));
  }
  return pts;
}

function union(polys: Vec2[][]): Vec2[] {
  const [first, ...rest] = polys.map((p) => [p]) as any[];
  const res = polygonClipping.union(first, ...rest) as unknown as Vec2[][][];
  // keep the largest outer ring
  let best: Vec2[] = [], bestA = -1;
  for (const poly of res) {
    const ring = poly[0].slice(0, -1);
    const a = Math.abs(signed(ring));
    if (a > bestA) { bestA = a; best = ring; }
  }
  return ccw(best.map(([x, y]) => P(x, y)));
}

/**
 * V-fold silhouettes: outline in piece coordinates (x from -w/2 to w/2, y up from 0 to h), counter-clockwise.
 * Every shape stands on a base along y = 0 that crosses x = 0, so both halves are glued along a good length.
 */
export function vShape(shape: string, w: number, h: number, custom?: Vec2[]): Vec2[] {
  const W = w / 2;
  switch (shape) {
    case "tree": {
      const g = Math.min(8, h * 0.1);
      return union([mound(W, g), fir(0, W * 0.96, g + h * 0.07, h, Math.max(5, w * 0.12), g)]);
    }
    case "forest": {
      const g = Math.min(10, h * 0.13);
      return union([
        mound(W, g),
        fir(W * 0.58, W * 0.4, g + h * 0.04, h * 0.66, Math.max(4, w * 0.07), g, 3),
        fir(-W * 0.6, W * 0.38, g + h * 0.04, h * 0.76, Math.max(4, w * 0.07), g, 3),
        fir(0, W * 0.5, g + h * 0.05, h, Math.max(5, w * 0.08), g, 4),
      ]);
    }
    case "mountains":
      return [P(-W, 0), P(W, 0), P(W, h * 0.3), P(W * 0.78, h * 0.5), P(W * 0.6, h * 0.42), P(W * 0.36, h * 0.7), P(W * 0.24, h * 0.64),
        P(0, h), P(-W * 0.16, h * 0.84), P(-W * 0.26, h * 0.88), P(-W * 0.46, h * 0.56), P(-W * 0.62, h * 0.64), P(-W * 0.82, h * 0.4), P(-W, h * 0.28)];
    case "heart": {
      const n = 72;
      const raw: Vec2[] = [];
      for (let i = 0; i < n; i++) {
        const t = (2 * Math.PI * i) / n;
        raw.push([16 * Math.pow(Math.sin(t), 3), 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)]);
      }
      const cut = -6.5, top = 11.8;
      const clip: Vec2[] = [];
      for (let i = 0; i < n; i++) {
        const a = raw[i], b = raw[(i + 1) % n];
        const ina = a[1] >= cut, inb = b[1] >= cut;
        if (ina) clip.push(a);
        if (ina !== inb) {
          const t = (cut - a[1]) / (b[1] - a[1]);
          clip.push([a[0] + t * (b[0] - a[0]), cut]);
        }
      }
      return ccw(clip.map(([x, y]) => P((x * W) / 16, ((y - cut) * h) / (top - cut))));
    }
    case "house": {
      const B = W * 0.8, wall = h * 0.56;
      const roofY = (x: number) => wall + (h - wall) * (1 - Math.abs(x) / W);
      const c0 = W * 0.42, c1 = W * 0.64, ct = roofY(c0) + (h - wall) * 0.14;
      return [P(-B, 0), P(B, 0), P(B, wall), P(W, wall), P(c1, roofY(c1)), P(c1, ct), P(c0, ct), P(c0, roofY(c0)), P(0, h), P(-W, wall), P(-B, wall)];
    }
    case "castle": {
      const T = h * 0.74, tw = W * 0.32, wall = h * 0.46, kw = W * 0.3, c = Math.min(5, h * 0.06), K = h * 0.8;
      return mirrored(W, [P(W, T), P(W - tw / 3, T), P(W - tw / 3, T - c), P(W - (2 * tw) / 3, T - c), P(W - (2 * tw) / 3, T), P(W - tw, T),
        P(W - tw, wall), P(kw, wall), P(kw, K), P(0, h)]);
    }
    case "custom":
      return ccw((custom ?? []).map((q) => P(q[0], q[1])));
    case "rect":
    default:
      return [P(-W, 0), P(W, 0), P(W, h), P(-W, h)];
  }
}

function signed(poly: Vec2[]): number {
  let a = 0;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a / 2;
}

function ccw(poly: Vec2[]): Vec2[] {
  return signed(poly) < 0 ? [...poly].reverse() : poly;
}
