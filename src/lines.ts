import { Vec2, sub2, dot2, cross2, dist2, add2, scale2 } from "./geometry/vec.js";
import type { Pattern } from "./pattern.js";

export interface Segment { a: Vec2; b: Vec2 }
export interface Crease extends Segment { panel: string; angle: number }

const TOL = 1e-3;

function collinearOverlap(seg: Segment, other: Segment): [number, number] | null {
  const d = sub2(seg.b, seg.a);
  const L2 = dot2(d, d);
  if (L2 < 1e-12) return null;
  const L = Math.sqrt(L2);
  // other must lie on the same line
  const off1 = Math.abs(cross2(d, sub2(other.a, seg.a))) / L;
  const off2 = Math.abs(cross2(d, sub2(other.b, seg.a))) / L;
  if (off1 > TOL || off2 > TOL) return null;
  let t0 = dot2(sub2(other.a, seg.a), d) / L2;
  let t1 = dot2(sub2(other.b, seg.a), d) / L2;
  if (t0 > t1) [t0, t1] = [t1, t0];
  const lo = Math.max(0, t0), hi = Math.min(1, t1);
  return hi - lo > TOL / L ? [lo, hi] : null;
}

function subtract(seg: Segment, covers: Segment[]): Segment[] {
  let intervals: [number, number][] = [[0, 1]];
  for (const c of covers) {
    const ov = collinearOverlap(seg, c);
    if (!ov) continue;
    const next: [number, number][] = [];
    for (const [s, e] of intervals) {
      if (ov[1] <= s || ov[0] >= e) { next.push([s, e]); continue; }
      if (ov[0] > s) next.push([s, ov[0]]);
      if (ov[1] < e) next.push([ov[1], e]);
    }
    intervals = next;
    if (!intervals.length) break;
  }
  const d = sub2(seg.b, seg.a);
  return intervals
    .filter(([s, e]) => (e - s) * Math.hypot(d[0], d[1]) > 0.01)
    .map(([s, e]) => ({ a: add2(seg.a, scale2(d, s)), b: add2(seg.a, scale2(d, e)) }));
}

export function creases(p: Pattern): Crease[] {
  const out: Crease[] = [];
  for (const x of p.panels) {
    if (!x.hinge || !x.parent) continue;
    for (const s of x.hinge.segments ?? [x.hinge]) out.push({ a: s.a, b: s.b, panel: x.id, angle: x.angle ?? 0 });
  }
  for (const l of p.links ?? []) out.push({ a: l.a, b: l.b, panel: l.panel, angle: l.angle });
  return out;
}

/** Cut segments of one piece: every panel edge (and window edge) that is not a fold line, without duplicates. */
export function cutSegments(p: Pattern, piece?: string): Segment[] {
  const panels = p.panels.filter((x) => !piece || x.piece === piece);
  const ids = new Set(panels.map((x) => x.id));
  const hinges: Segment[] = creases(p).filter((c) => ids.has(c.panel));
  const out: Segment[] = [];
  for (const panel of panels) {
    for (const o of [panel.outline, ...(panel.holes ?? [])]) {
      for (let i = 0; i < o.length; i++) {
        const seg = { a: o[i], b: o[(i + 1) % o.length] };
        for (const s of subtract(seg, hinges)) out.push(...subtract(s, out));
      }
    }
  }
  return out;
}

const key = (p: Vec2) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`;

/** Join segments that share end points into polylines (closed ones repeat their first point at the end). */
export function chain(segs: Segment[]): Vec2[][] {
  const unused = new Set(segs.map((_, i) => i));
  const byPoint = new Map<string, number[]>();
  segs.forEach((s, i) => {
    for (const p of [s.a, s.b]) {
      const k = key(p);
      if (!byPoint.has(k)) byPoint.set(k, []);
      byPoint.get(k)!.push(i);
    }
  });
  const lines: Vec2[][] = [];
  while (unused.size) {
    const first = unused.values().next().value as number;
    unused.delete(first);
    const line: Vec2[] = [segs[first].a, segs[first].b];
    for (const dir of [1, -1]) {
      for (;;) {
        const end = dir === 1 ? line[line.length - 1] : line[0];
        const next = (byPoint.get(key(end)) ?? []).find((i) => unused.has(i));
        if (next === undefined) break;
        unused.delete(next);
        const s = segs[next];
        const other = dist2(s.a, end) < 0.02 ? s.b : s.a;
        if (dir === 1) line.push(other); else line.unshift(other);
      }
    }
    lines.push(line);
  }
  return lines;
}

export function totalLength(segs: Segment[]): number {
  return segs.reduce((s, x) => s + dist2(x.a, x.b), 0);
}
