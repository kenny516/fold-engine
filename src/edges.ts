import { Vec2, Vec3, sub3, dot3, cross3, len3, add3, scale3, applyAffine, to3, sub2, dot2, cross2, dist2 } from "./geometry/vec.js";
import { transforms, ASSEMBLED } from "./fold.js";
import type { Pattern, Panel } from "./pattern.js";
import type { Issue } from "./validate.js";

const STRUCTURAL = new Set(["wall", "base", "lid", "header"]);

interface CutEdge { panel: Panel; a: Vec2; b: Vec2; A: Vec3; B: Vec3 }

/** Edges of a panel that are cut, not folded: its outline minus its own fold line and its children's. */
function cutEdges(p: Pattern, panel: Panel): [Vec2, Vec2][] {
  // the short ends left beside a flap's inset are clearance, not edges to close
  const thickness = p.material.thickness;
  const hinges = p.panels.filter((x) => x.hinge && (x.id === panel.id || x.parent === panel.id)).map((x) => x.hinge!);
  const out: [Vec2, Vec2][] = [];
  const o = panel.outline;
  for (let i = 0; i < o.length; i++) {
    const a = o[i], b = o[(i + 1) % o.length];
    const d = sub2(b, a), L2 = dot2(d, d);
    if (L2 < 1e-6) continue;
    const L = Math.sqrt(L2);
    let parts: [number, number][] = [[0, 1]];
    for (const h of hinges) {
      if (Math.abs(cross2(d, sub2(h.a, a))) / L > 0.01 || Math.abs(cross2(d, sub2(h.b, a))) / L > 0.01) continue;
      let t0 = dot2(sub2(h.a, a), d) / L2, t1 = dot2(sub2(h.b, a), d) / L2;
      if (t0 > t1) [t0, t1] = [t1, t0];
      parts = parts.flatMap(([s, e]) => (t1 <= s || t0 >= e ? [[s, e]] : [...(t0 > s ? [[s, t0]] : []), ...(t1 < e ? [[t1, e]] : [])]) as [number, number][]);
    }
    for (const [s, e] of parts) if ((e - s) * L > 3 + 2 * thickness) out.push([[a[0] + d[0] * s, a[1] + d[1] * s], [a[0] + d[0] * e, a[1] + d[1] * e]]);
  }
  return out;
}

const distToLine = (p: Vec3, a: Vec3, u: Vec3) => len3(cross3(sub3(p, a), u));

export interface EdgeReport {
  /** Structural edges that meet another panel's edge once folded. */
  meeting: [string, string][];
  /** Structural edges with nothing along them once folded (openings). */
  open: string[];
  issues: Issue[];
}

/**
 * Looks at the cut edges of walls, bases, lids and headers once folded: which ones close against
 * another panel, which ones stay open, and which pairs almost meet (a sign of a wrong size).
 */
export function edgeReport(p: Pattern, name: (panel: string, a: Vec2, b: Vec2) => string = (id) => id): EdgeReport {
  const T = transforms(p, ASSEMBLED);
  const t = p.material.thickness;
  const meetTol = Math.max(0.6, 1.6 * t);
  const edges: CutEdge[] = [];
  for (const panel of p.panels) {
    if (!STRUCTURAL.has(panel.role)) continue;
    const m = T.get(panel.id)!;
    for (const [a, b] of cutEdges(p, panel)) edges.push({ panel, a, b, A: applyAffine(m, to3(a)), B: applyAffine(m, to3(b)) });
  }
  // fold lines of structural panels close an edge too (a wall top against a lid's tuck crease)
  const nCut = edges.length;
  for (const panel of p.panels) {
    if (!panel.hinge || !panel.parent) continue;
    const parent = p.panels.find((x) => x.id === panel.parent);
    if (!STRUCTURAL.has(panel.role) && !(parent && STRUCTURAL.has(parent.role))) continue;
    const m = T.get(panel.id)!;
    // named after the parent's edge it sits on
    edges.push({ panel: parent ?? panel, a: panel.hinge.a, b: panel.hinge.b, A: applyAffine(m, to3(panel.hinge.a)), B: applyAffine(m, to3(panel.hinge.b)) });
  }
  const meeting: [string, string][] = [];
  const issues: Issue[] = [];
  const met = new Set<number>();
  const near: { i: number; j: number; gap: number }[] = [];
  for (let i = 0; i < edges.length; i++) {
    for (let j = i + 1; j < edges.length; j++) {
      const E = edges[i], G = edges[j];
      if (i >= nCut && j >= nCut) continue;
      if (E.panel.id === G.panel.id || E.panel.piece !== G.panel.piece) continue;
      const dE = sub3(E.B, E.A), LE = len3(dE);
      const dG = sub3(G.B, G.A), LG = len3(dG);
      if (LE < 1e-6 || LG < 1e-6) continue;
      const u = scale3(dE, 1 / LE);
      if (len3(cross3(u, scale3(dG, 1 / LG))) > 0.06) continue;
      // overlap along the line
      let s0 = dot3(sub3(G.A, E.A), u), s1 = dot3(sub3(G.B, E.A), u);
      if (s0 > s1) [s0, s1] = [s1, s0];
      const ov = Math.min(LE, s1) - Math.max(0, s0);
      if (ov < Math.max(3, 0.5 * Math.min(LE, LG))) continue;
      const gap = Math.max(distToLine(G.A, E.A, u), distToLine(G.B, E.A, u));
      if (gap <= meetTol) { met.add(i); met.add(j); if (j < nCut) meeting.push([name(E.panel.id, E.a, E.b), name(G.panel.id, G.a, G.b)]); }
      else if (gap < 12) near.push({ i, j, gap });
    }
  }
  for (const { i, j, gap } of near) {
    if (j >= nCut ? met.has(i) : met.has(i) && met.has(j)) continue;
    const E = edges[i], G = edges[j];
    issues.push({
      severity: "warning", code: "EDGES_ALMOST_MEET",
      message: `${name(E.panel.id, E.a, E.b)} and ${name(G.panel.id, G.a, G.b)} end up side by side ${gap.toFixed(1)} mm apart once folded, so there is a gap between them.`,
      panels: [E.panel.id, G.panel.id], value: gap,
      fix: "If they should close against each other, change a panel size or fold angle by about that much.",
    });
    met.add(i); met.add(j);
  }
  const open = edges.slice(0, nCut).map((e, k) => (met.has(k) ? "" : name(e.panel.id, e.a, e.b))).filter(Boolean);
  return { meeting, open: [...new Set(open)], issues };
}
