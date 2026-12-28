import { Vec2, Vec3, Affine, sub3, add3, dot3, cross3, norm3, len3, scale3, dist3, applyAffine, to3, sub2, dist2, norm2, cross2, dot2 } from "./geometry/vec.js";
import { area, isSimple, segmentOnBoundary, intersectionArea, differenceArea, unionArea, inset, triangulate, bbox2, distPointSegment } from "./geometry/polygon.js";
import { transforms, printedNormal, topoOrder, ASSEMBLED, FOLDED } from "./fold.js";
import { cutSegments, creases, totalLength } from "./lines.js";
import type { Pattern, Panel } from "./pattern.js";
import { checkClosure } from "./closure.js";

export type Severity = "error" | "warning" | "info";

export interface Issue {
  severity: Severity;
  code: string;
  message: string;
  panels?: string[];
  value?: number;
  fix?: string;
}

export interface PieceMeasure {
  piece: string;
  label: string;
  /** Folded size between mid-planes, mm. */
  size: [number, number, number];
  /** Outside size (size + one board thickness), mm. */
  outside: [number, number, number];
  /** Inside size (size - one board thickness), mm. */
  inside: [number, number, number];
  facesClosed: number;
}

export interface Report {
  ok: boolean;
  summary: string;
  checks: { name: string; passed: boolean; detail: string }[];
  issues: Issue[];
  measurements: {
    sheet: { width: number; height: number };
    boardArea: number;
    cutLength: number;
    creaseLength: number;
    glueArea: number;
    panels: number;
    pieces: PieceMeasure[];
  };
}

export const SHEETS: Record<string, [number, number]> = {
  A4: [210, 297], A3: [297, 420], A2: [420, 594], letter: [215.9, 279.4], tabloid: [279.4, 431.8],
  "cricut-12x12": [304.8, 304.8], "cricut-12x24": [304.8, 609.6], "silhouette-12x12": [304.8, 304.8],
};

export interface ValidateOptions {
  /** Sheet name (A4, A3, cricut-12x12...) or [width, height] in mm. */
  sheet?: string | [number, number];
  /** Distance tolerance, mm. */
  tolerance?: number;
}

/** Orthonormal basis of the plane with normal n. */
function basis(n: Vec3): [Vec3, Vec3] {
  const ref: Vec3 = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  const u = norm3(cross3(n, ref));
  return [u, cross3(n, u)];
}

function project(pts: Vec3[], o: Vec3, u: Vec3, v: Vec3): Vec2[] {
  return pts.map((p) => {
    const d = sub3(p, o);
    return [dot3(d, u), dot3(d, v)];
  });
}

function distPointSegment3(p: Vec3, a: Vec3, b: Vec3): number {
  const ab = sub3(b, a);
  const l2 = dot3(ab, ab);
  if (l2 < 1e-12) return dist3(p, a);
  const t = Math.max(0, Math.min(1, dot3(sub3(p, a), ab) / l2));
  return dist3(p, add3(a, scale3(ab, t)));
}

/** Möller–Trumbore segment / triangle test (strict interior). */
function segHitsTri(p: Vec3, q: Vec3, a: Vec3, b: Vec3, c: Vec3): boolean {
  const d = sub3(q, p);
  const e1 = sub3(b, a), e2 = sub3(c, a);
  const h = cross3(d, e2);
  const det = dot3(e1, h);
  if (Math.abs(det) < 1e-9) return false;
  const f = 1 / det;
  const s = sub3(p, a);
  const uu = f * dot3(s, h);
  if (uu < 1e-6 || uu > 1 - 1e-6) return false;
  const qq = cross3(s, e1);
  const vv = f * dot3(d, qq);
  if (vv < 1e-6 || uu + vv > 1 - 1e-6) return false;
  const t = f * dot3(e2, qq);
  return t > 1e-6 && t < 1 - 1e-6;
}

function trisIntersect(A: Vec3[], B: Vec3[]): boolean {
  for (let i = 0; i < 3; i++) if (segHitsTri(A[i], A[(i + 1) % 3], B[0], B[1], B[2])) return true;
  for (let i = 0; i < 3; i++) if (segHitsTri(B[i], B[(i + 1) % 3], A[0], A[1], A[2])) return true;
  return false;
}

interface Folded {
  panel: Panel;
  pts: Vec3[];
  normal: Vec3;
  tris: Vec3[][];
  min: Vec3;
  max: Vec3;
}

function hingeDepth(panel: Panel): number {
  if (!panel.hinge) return Infinity;
  const { a, b } = panel.hinge;
  const u = norm2(sub2(b, a));
  return Math.max(...panel.outline.map((p) => Math.abs(cross2(u, sub2(p, a)))));
}

function minWidth(poly: Vec2[]): number {
  // smallest width over the edge directions (rotating calipers on the polygon's own edges)
  let best = Infinity;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    if (dist2(a, b) < 1) continue;
    const u = norm2(sub2(b, a));
    const w = Math.max(...poly.map((p) => Math.abs(cross2(u, sub2(p, a)))));
    best = Math.min(best, w);
  }
  return best;
}

export function validate(p: Pattern, opts: ValidateOptions = {}): Report {
  const tol = opts.tolerance ?? Math.max(0.3, p.material.thickness * 0.75);
  const issues: Issue[] = [];
  const checks: Report["checks"] = [];
  const add = (i: Issue) => issues.push(i);
  const check = (name: string, before: number, detail: () => string) => {
    const errs = issues.slice(before).filter((x) => x.severity === "error").length;
    checks.push({ name, passed: errs === 0, detail: errs ? `${errs} problem${errs > 1 ? "s" : ""}` : detail() });
  };
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const name = (id: string) => byId.get(id)?.label ?? id;
  const t = p.material.thickness;

  // 1. Structure
  let n0 = issues.length;
  const ids = new Set<string>();
  for (const panel of p.panels) {
    if (ids.has(panel.id)) add({ severity: "error", code: "DUPLICATE_ID", message: `Two panels are called "${panel.id}".`, panels: [panel.id] });
    ids.add(panel.id);
    if (panel.outline.length < 3 || area(panel.outline) < 1) add({ severity: "error", code: "PANEL_DEGENERATE", message: `${panel.label} has no area.`, panels: [panel.id] });
    else if (!isSimple(panel.outline)) add({ severity: "error", code: "PANEL_SELF_INTERSECTS", message: `${panel.label}'s outline crosses itself.`, panels: [panel.id], fix: "List the outline points in order around the panel." });
    if (panel.parent && !panel.hinge) add({ severity: "error", code: "HINGE_MISSING", message: `${panel.label} folds from ${name(panel.parent)} but has no fold line.`, panels: [panel.id] });
    if (panel.angle !== undefined && Math.abs(panel.angle) > 180) add({ severity: "error", code: "ANGLE_RANGE", message: `${panel.label} folds by ${panel.angle}°; a fold is between -180° and 180°.`, panels: [panel.id] });
    if (panel.parent && byId.get(panel.parent) && byId.get(panel.parent)!.piece !== panel.piece) add({ severity: "error", code: "PIECE_MISMATCH", message: `${panel.label} folds from a panel of another piece.`, panels: [panel.id, panel.parent] });
  }
  for (const piece of p.pieces) {
    const roots = p.panels.filter((x) => x.piece === piece.id && !x.parent);
    if (roots.length !== 1) add({ severity: "error", code: "PIECE_ROOTS", message: `Piece "${piece.label}" has ${roots.length} panels that fold from nothing; it needs exactly one (its root). Separate parts of the same board must be joined by a fold.`, panels: roots.map((x) => x.id) });
    else if (roots[0].id !== piece.root) add({ severity: "warning", code: "PIECE_ROOT_NAME", message: `Piece "${piece.label}" says its root is "${piece.root}" but the panel without a parent is "${roots[0].id}".` });
  }
  for (const panel of p.panels) if (!p.pieces.some((x) => x.id === panel.piece)) add({ severity: "error", code: "UNKNOWN_PIECE", message: `${panel.label} belongs to unknown piece "${panel.piece}".`, panels: [panel.id] });
  try { topoOrder(p); } catch (e) { add({ severity: "error", code: "FOLD_TREE", message: (e as Error).message }); }
  check("Pattern structure", n0, () => `${p.panels.length} panels in ${p.pieces.length} piece${p.pieces.length > 1 ? "s" : ""}`);
  if (issues.some((x) => x.severity === "error")) return finish();

  // 2. Fold lines sit on both panels
  n0 = issues.length;
  for (const panel of p.panels) {
    if (!panel.hinge || !panel.parent) continue;
    const parent = byId.get(panel.parent)!;
    const { a, b } = panel.hinge;
    if (dist2(a, b) < 1) add({ severity: "error", code: "HINGE_SHORT", message: `The fold between ${panel.label} and ${parent.label} is shorter than 1 mm.`, panels: [panel.id] });
    if (!segmentOnBoundary(panel.outline, a, b, 0.01)) add({ severity: "error", code: "HINGE_NOT_ON_PANEL", message: `The fold line of ${panel.label} is not along one of its edges.`, panels: [panel.id], fix: "Make the hinge segment one edge of the panel outline." });
    if (!segmentOnBoundary(parent.outline, a, b, 0.01)) add({ severity: "error", code: "HINGE_NOT_ON_PARENT", message: `${panel.label} folds along a line that is not an edge of ${parent.label}.`, panels: [panel.id, parent.id], fix: "The two panels must touch along the fold line." });
  }
  check("Fold lines on panel edges", n0, () => `${p.panels.filter((x) => x.parent).length} folds`);

  // 3. Flat layout: panels must not overlap on the sheet
  n0 = issues.length;
  const flatBoxes = p.panels.map((x) => bbox2(x.outline));
  for (let i = 0; i < p.panels.length; i++) {
    for (let j = i + 1; j < p.panels.length; j++) {
      const A = flatBoxes[i], B = flatBoxes[j];
      if (A.maxX <= B.minX || B.maxX <= A.minX || A.maxY <= B.minY || B.maxY <= A.minY) continue;
      const ov = intersectionArea(p.panels[i].outline, p.panels[j].outline);
      if (ov > 0.5) add({ severity: "error", code: "FLAT_OVERLAP", message: `${p.panels[i].label} and ${p.panels[j].label} overlap by ${ov.toFixed(1)} mm² on the flat sheet, so they cannot be cut from one board.`, panels: [p.panels[i].id, p.panels[j].id], value: ov, fix: "Shrink or taper one of them, or move the flap to another edge." });
    }
  }
  check("No overlap on the flat sheet", n0, () => "every panel has its own board");

  // Sheet
  const all = p.panels.flatMap((x) => x.outline);
  const sb = bbox2(all);
  const sheetW = sb.w, sheetH = sb.h;
  if (opts.sheet) {
    const s = Array.isArray(opts.sheet) ? opts.sheet : SHEETS[opts.sheet];
    if (!s) add({ severity: "warning", code: "UNKNOWN_SHEET", message: `Unknown sheet "${opts.sheet}". Known: ${Object.keys(SHEETS).join(", ")}.` });
    else {
      n0 = issues.length;
      const m = 5;
      const fits = (w: number, h: number) => (w + 2 * m <= s[0] && h + 2 * m <= s[1]) || (w + 2 * m <= s[1] && h + 2 * m <= s[0]);
      if (!fits(sheetW, sheetH)) {
        const piecesFit = p.pieces.every((pc) => {
          const bb = bbox2(p.panels.filter((x) => x.piece === pc.id).flatMap((x) => x.outline));
          return fits(bb.w, bb.h);
        });
        add({
          severity: piecesFit && p.pieces.length > 1 ? "warning" : "error", code: "SHEET_TOO_SMALL",
          message: `The layout is ${sheetW.toFixed(0)} × ${sheetH.toFixed(0)} mm and does not fit on ${Array.isArray(opts.sheet) ? "the sheet" : opts.sheet} (${s[0]} × ${s[1]} mm) with a 5 mm margin.` + (piecesFit && p.pieces.length > 1 ? " Each piece fits on its own sheet." : ""),
          value: Math.max(sheetW, sheetH), fix: piecesFit && p.pieces.length > 1 ? "Cut each piece on its own sheet." : "Use a bigger sheet or make the box smaller.",
        });
      }
      check(`Fits the ${Array.isArray(opts.sheet) ? "sheet" : opts.sheet} sheet`, n0, () => `${sheetW.toFixed(0)} × ${sheetH.toFixed(0)} mm`);
    }
  }

  // Manufacturing rules of thumb
  for (const panel of p.panels) {
    const d = hingeDepth(panel);
    if (panel.role === "glue" && d < 8) add({ severity: "warning", code: "GLUE_FLAP_NARROW", message: `${panel.label} is only ${d.toFixed(1)} mm wide; glue flaps under 8 mm tend to peel.`, panels: [panel.id], value: d });
    if (panel.role === "tuck" && d < 7) add({ severity: "warning", code: "TUCK_SHORT", message: `${panel.label} is only ${d.toFixed(1)} mm deep and may not hold the lid shut.`, panels: [panel.id], value: d });
    const w = minWidth(panel.outline);
    if (w < Math.max(3, 4 * t)) add({ severity: "warning", code: "FEATURE_TOO_SMALL", message: `${panel.label} is only ${w.toFixed(1)} mm across, too thin to cut and fold cleanly in ${t} mm board.`, panels: [panel.id], value: w });
  }

  // 4. Fold it
  let T: Map<string, Affine>, L: Map<string, Affine>;
  try {
    T = transforms(p, ASSEMBLED);
    L = transforms(p, FOLDED);
  } catch (e) {
    add({ severity: "error", code: "FOLD_FAILED", message: (e as Error).message });
    return finish();
  }
  const mk = (panel: Panel, m: Affine): Folded => {
    const pts = panel.outline.map((q) => applyAffine(m, to3(q)));
    const normal = printedNormal(m);
    const idx = triangulate(panel.outline);
    const tris: Vec3[][] = [];
    for (let k = 0; k < idx.length; k += 3) tris.push([pts[idx[k]], pts[idx[k + 1]], pts[idx[k + 2]]]);
    const min: Vec3 = [Infinity, Infinity, Infinity], max: Vec3 = [-Infinity, -Infinity, -Infinity];
    for (const q of pts) for (let c = 0; c < 3; c++) { min[c] = Math.min(min[c], q[c]); max[c] = Math.max(max[c], q[c]); }
    return { panel, pts, normal, tris, min, max };
  };
  const F = new Map(p.panels.map((x) => [x.id, mk(x, T.get(x.id)!)]));
  const FL = new Map(p.panels.map((x) => [x.id, mk(x, L.get(x.id)!)]));
  const edgeOf = (id: string, a: Vec2, b: Vec2, M = T): [Vec3, Vec3] => [applyAffine(M.get(id)!, to3(a)), applyAffine(M.get(id)!, to3(b))];

  // 5. Seams close
  n0 = issues.length;
  for (const s of p.seams) {
    if (!byId.has(s.a.panel) || !byId.has(s.b.panel)) { add({ severity: "error", code: "SEAM_UNKNOWN_PANEL", message: `Seam "${s.label}" refers to an unknown panel.` }); continue; }
    const [a1, a2] = edgeOf(s.a.panel, s.a.a, s.a.b);
    const [b1, b2] = edgeOf(s.b.panel, s.b.a, s.b.b);
    const gap = Math.min(Math.max(dist3(a1, b1), dist3(a2, b2)), Math.max(dist3(a1, b2), dist3(a2, b1)));
    if (gap > tol) add({ severity: "error", code: "SEAM_GAP", message: `${s.label}: ${name(s.a.panel)} and ${name(s.b.panel)} miss each other by ${gap.toFixed(1)} mm once folded.`, panels: [s.a.panel, s.b.panel], value: gap, fix: "Check panel widths and fold angles: around a tube the fold angles must add up to 360°." });
  }
  check("Edges meet once folded", n0, () => `${p.seams.length} seam${p.seams.length === 1 ? "" : "s"} closed`);

  // 6. Glue flaps lie flat on their target
  n0 = issues.length;
  let glueArea = 0;
  const gluePairs = new Set<string>();
  for (const g of p.glue) {
    gluePairs.add(`${g.flap}|${g.target}`); gluePairs.add(`${g.target}|${g.flap}`);
    const A = F.get(g.flap), B = F.get(g.target);
    if (!A || !B) { add({ severity: "error", code: "GLUE_UNKNOWN_PANEL", message: `A glue joint refers to an unknown panel (${g.flap} → ${g.target}).` }); continue; }
    const par = len3(cross3(A.normal, B.normal));
    const off = Math.max(...A.pts.map((q) => Math.abs(dot3(sub3(q, B.pts[0]), B.normal))));
    if (par > 0.02 || off > tol) {
      add({ severity: "error", code: "GLUE_NOT_FLAT", message: `${A.panel.label} does not lie flat against ${B.panel.label} once folded (${off.toFixed(1)} mm off).`, panels: [g.flap, g.target], value: off, fix: "Check which panel the flap is glued to and the fold angles on the way." });
      continue;
    }
    const [u, v] = basis(B.normal);
    const pa = project(A.pts, B.pts[0], u, v), pb = project(B.pts, B.pts[0], u, v);
    const outside = differenceArea(pa, pb), total = area(pa);
    const ov = total - outside;
    glueArea += ov;
    if (outside > Math.max(1, total * 0.03)) add({ severity: "error", code: "GLUE_OVERHANG", message: `${(100 * outside / total).toFixed(0)}% of ${A.panel.label} sticks out past ${B.panel.label}.`, panels: [g.flap, g.target], value: outside, fix: "Make the flap narrower or shorter, or taper its ends." });
  }
  check("Glue flaps land on their panel", n0, () => `${p.glue.length} joint${p.glue.length === 1 ? "" : "s"}, ${(glueArea / 100).toFixed(1)} cm² of glue`);

  // 7. Lids rest on the wall edges
  n0 = issues.length;
  const walls = p.panels.filter((x) => x.role === "wall");
  for (const lid of p.panels.filter((x) => x.role === "lid")) {
    const f = F.get(lid.id)!;
    for (let i = 0; i < lid.outline.length; i++) {
      const a = lid.outline[i], b = lid.outline[(i + 1) % lid.outline.length];
      if (lid.hinge && distPointSegment(a, lid.hinge.a, lid.hinge.b) < 0.01 && distPointSegment(b, lid.hinge.a, lid.hinge.b) < 0.01) continue;
      const [A, B] = edgeOf(lid.id, a, b);
      let best = Infinity;
      for (const w of walls.filter((x) => x.piece === lid.piece)) {
        const wp = F.get(w.id)!.pts;
        for (let k = 0; k < wp.length; k++) {
          const P = wp[k], Q = wp[(k + 1) % wp.length];
          best = Math.min(best, Math.max(distPointSegment3(A, P, Q), distPointSegment3(B, P, Q)));
        }
      }
      if (best > tol) add({ severity: "error", code: "LID_GAP", message: `An edge of ${lid.label} is ${best.toFixed(1)} mm away from the top of the walls once closed.`, panels: [lid.id], value: best, fix: "The lid must have the same size and shape as the opening of the walls." });
    }
  }
  check("Lids fit the opening", n0, () => { const n = p.panels.filter((x) => x.role === "lid").length; return `${n} lid${n === 1 ? "" : "s"} checked`; });

  // 8. Collisions and stacking
  n0 = issues.length;
  const shrink = Math.min(0.2, t * 0.5);
  const insetTris = new Map<string, Vec3[][]>();
  const trisFor = (f: Folded) => {
    if (!insetTris.has(f.panel.id)) {
      const ins = inset(f.panel.outline, shrink);
      const m = T.get(f.panel.id)!;
      const pts = ins.map((q) => applyAffine(m, to3(q)));
      const idx = ins.length >= 3 ? triangulate(ins) : [];
      const tris: Vec3[][] = [];
      for (let k = 0; k < idx.length; k += 3) tris.push([pts[idx[k]], pts[idx[k + 1]], pts[idx[k + 2]]]);
      insetTris.set(f.panel.id, tris);
    }
    return insetTris.get(f.panel.id)!;
  };
  let stacked = 0;
  const list = [...F.values()];
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const A = list[i], B = list[j];
      if (A.panel.parent === B.panel.id || B.panel.parent === A.panel.id) continue;
      let sep = false;
      for (let c = 0; c < 3; c++) if (A.max[c] < B.min[c] - 0.01 || B.max[c] < A.min[c] - 0.01) sep = true;
      if (sep) continue;
      const parallel = len3(cross3(A.normal, B.normal)) < 1e-3;
      if (parallel) {
        const off = Math.abs(dot3(sub3(B.pts[0], A.pts[0]), A.normal));
        if (off > 0.05) continue;
        const [u, v] = basis(A.normal);
        const ov = intersectionArea(project(A.pts, A.pts[0], u, v), project(B.pts, A.pts[0], u, v));
        if (ov < 1) continue;
        if (gluePairs.has(`${A.panel.id}|${B.panel.id}`)) continue;
        if ((A.panel.layer ?? 0) === (B.panel.layer ?? 0)) {
          add({ severity: "error", code: "OVERLAP_SAME_LAYER", message: `${A.panel.label} and ${B.panel.label} end up in the same place (${ov.toFixed(0)} mm² overlap) without one going under the other.`, panels: [A.panel.id, B.panel.id], value: ov, fix: (() => {
            const later = (B.panel.step ?? 0) >= (A.panel.step ?? 0) ? B.panel : A.panel;
            return `Make them shorter so they do not overlap, or put ${later.label} (it folds in last) further inside: layer ${(later.layer ?? 0) + 1}.`;
          })() });
        } else stacked++;
        continue;
      }
      let hit = false;
      for (const ta of trisFor(A)) {
        for (const tb of trisFor(B)) if (trisIntersect(ta, tb)) { hit = true; break; }
        if (hit) break;
      }
      if (hit) add({ severity: "error", code: "COLLISION", message: `${A.panel.label} goes through ${B.panel.label} once folded.`, panels: [A.panel.id, B.panel.id], fix: collisionHint(A.panel, B.panel) });
    }
  }
  check("Nothing goes through anything", n0, () => `${stacked} stacked pair${stacked === 1 ? "" : "s"} in the right order`);

  // 9. Stays shut: every fold is kept in place by glue, a tuck or the panel over it
  if (p.kind !== "card") {
    n0 = issues.length;
    const closure = checkClosure(p, T, tol);
    issues.push(...closure.issues);
    check("Stays shut once closed", n0, () => closure.detail);
  }

  // 10. Size and closure of each piece
  n0 = issues.length;
  const pieceMeasures: PieceMeasure[] = [];
  for (const piece of p.pieces) {
    const inPiece = [...FL.values()].filter((x) => x.panel.piece === piece.id);
    const structural = inPiece.filter((x) => STRUCTURAL.has(x.panel.role));
    const fs = structural.length ? structural : inPiece;
    const min: Vec3 = [Infinity, Infinity, Infinity], max: Vec3 = [-Infinity, -Infinity, -Infinity];
    for (const f of fs) for (let c = 0; c < 3; c++) { min[c] = Math.min(min[c], f.min[c]); max[c] = Math.max(max[c], f.max[c]); }
    // flaps that fold inside must stay inside the walls
    for (const f of inPiece) {
      if (STRUCTURAL.has(f.panel.role)) continue;
      let out = 0;
      for (const q of f.pts) for (let c = 0; c < 3; c++) out = Math.max(out, min[c] - q[c], q[c] - max[c]);
      if (out > tol) {
        const what = f.panel.role === "tuck" ? "TUCK_TOO_LONG" : f.panel.role === "glue" ? "GLUE_FLAP_TOO_BIG" : "FLAP_STICKS_OUT";
        add({ severity: "error", code: what, message: `${f.panel.label} sticks ${out.toFixed(1)} mm out of the box once folded.`, panels: [f.panel.id], value: out, fix: `Make it at least ${Math.ceil(out + 1)} mm shorter.` });
      }
    }
    const size = [0, 1, 2].map((c) => max[c] - min[c]) as [number, number, number];
    // faces of the bounding box covered by panels
    let closed = 0;
    for (let c = 0; c < 3; c++) {
      for (const side of [min[c], max[c]]) {
        const onFace = fs.filter((f) => f.pts.every((q) => Math.abs(q[c] - side) < 0.05));
        if (!onFace.length) continue;
        const dims = [0, 1, 2].filter((k) => k !== c);
        const polys = onFace.map((f) => f.pts.map((q) => [q[dims[0]], q[dims[1]]] as Vec2));
        const faceArea = size[dims[0]] * size[dims[1]];
        if (faceArea > 0 && unionArea(polys) >= faceArea * 0.97) closed++;
      }
    }
    const ord = (x: [number, number, number]) => x.map((v) => Math.round(v * 10) / 10) as [number, number, number];
    pieceMeasures.push({ piece: piece.id, label: piece.label, size: ord(size), outside: ord(size.map((v) => v + t) as any), inside: ord(size.map((v) => v - t) as any), facesClosed: closed });
    const exp = p.expect?.[piece.id];
    if (exp?.bbox) {
      const got = [...size].sort((a, b) => a - b), want = [...exp.bbox].sort((a, b) => a - b);
      const worst = Math.max(...got.map((g, k) => Math.abs(g - want[k])));
      if (worst > Math.max(tol, 0.005 * want[2])) add({ severity: "error", code: "SIZE_MISMATCH", message: `${piece.label} folds to ${got.map((x) => x.toFixed(1)).join(" × ")} mm instead of ${want.map((x) => x.toFixed(1)).join(" × ")} mm.`, value: worst });
    }
    if (exp?.faces !== undefined && closed < exp.faces) add({ severity: "error", code: "NOT_CLOSED", message: `${piece.label} has ${closed} closed side${closed === 1 ? "" : "s"} out of the ${exp.faces} it should have: there is a gap.`, value: closed, fix: "A lid or wall is smaller than the side it should cover." });
  }
  check("Folded size and closed sides", n0, () => pieceMeasures.map((m) => {
    const e = p.expect?.[m.piece];
    const what = e?.bbox || e?.faces !== undefined ? "" : " (no size or closed sides given, so only measured)";
    return `${m.label}: ${m.inside.join(" × ")} mm inside${e?.faces !== undefined ? `, ${m.facesClosed} closed sides` : ""}${what}`;
  }).join("; "));

  return finish();

  function finish(): Report {
    const cut = cutSegments(p);
    const errors = issues.filter((x) => x.severity === "error").length;
    const warnings = issues.filter((x) => x.severity === "warning").length;
    const ok = errors === 0;
    const allPts = p.panels.flatMap((x) => x.outline);
    const bb = allPts.length ? bbox2(allPts) : { w: 0, h: 0 };
    return {
      ok,
      summary: ok
        ? `Folds correctly: ${checks.length} checks passed${warnings ? `, ${warnings} warning${warnings > 1 ? "s" : ""}` : ""}.`
        : `${errors} problem${errors > 1 ? "s" : ""} found${warnings ? ` and ${warnings} warning${warnings > 1 ? "s" : ""}` : ""}. Fix them and check again.`,
      checks,
      issues,
      measurements: {
        sheet: { width: round(bb.w), height: round(bb.h) },
        boardArea: round(p.panels.reduce((s, x) => s + area(x.outline), 0)),
        cutLength: round(totalLength(cut)),
        creaseLength: round(totalLength(creases(p))),
        glueArea: round(glueAreaSafe()),
        panels: p.panels.length,
        pieces: pieceMeasuresSafe(),
      },
    };
  }
  function glueAreaSafe() { try { return glueArea; } catch { return 0; } }
  function pieceMeasuresSafe() { try { return pieceMeasures; } catch { return []; } }
}

const round = (x: number) => Math.round(x * 10) / 10;
const STRUCTURAL = new Set(["wall", "base", "lid", "header"]);

function collisionHint(a: Panel, b: Panel): string {
  const roles = [a.role, b.role];
  if (roles.includes("tuck")) return "The tuck flap is probably too long for the box height: make it shorter.";
  if (roles.includes("dust")) return "Dust flaps are probably too deep or too wide: make them smaller or taper their ends.";
  if (roles.includes("glue")) return "Taper the glue flap ends so they clear the neighbouring flaps.";
  return "Check the fold angles and panel sizes.";
}
