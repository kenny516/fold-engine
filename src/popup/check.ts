import { Vec2, Vec3, applyAffine, to3, sub3, cross3, dot3, dist3 } from "../geometry/vec.js";
import { area, isSimple, intersectionArea, differenceArea, inset, triangulate, bbox2, segmentOnBoundary } from "../geometry/polygon.js";
import { cutSegments, creases, totalLength } from "../lines.js";
import type { Pattern, Panel } from "../pattern.js";
import type { Report, Issue, ValidateOptions } from "../validate.js";
import { SHEETS } from "../validate.js";
import { cardTransforms } from "./motion.js";
import { ROOF_MARGIN } from "./shapes.js";
import { ridgeHeight, baseLength } from "./build.js";
import type { StepSpec, VFoldSpec } from "./types.js";

/** Opening angles at which the card is checked while it opens and closes. */
const SWEEP = Array.from({ length: 44 }, (_, i) => 4 + i * 4).concat([180]);

interface Placed { panel: Panel; pts: Vec3[]; tris: Vec3[][]; min: Vec3; max: Vec3 }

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
const trisIntersect = (A: Vec3[], B: Vec3[]) => {
  for (let i = 0; i < 3; i++) if (segHitsTri(A[i], A[(i + 1) % 3], B[0], B[1], B[2])) return true;
  for (let i = 0; i < 3; i++) if (segHitsTri(B[i], B[(i + 1) % 3], A[0], A[1], A[2])) return true;
  return false;
};

/** Checks a pop-up card: paper rules, flat layout, that it moves without tearing, that nothing collides while it opens and closes, and that it closes flat inside the card. */
export function validateCard(p: Pattern, opts: ValidateOptions = {}): Report {
  const data = p.card!;
  const W = data.width, D = data.depth, t = p.material.thickness;
  const issues: Issue[] = [];
  const checks: Report["checks"] = [];
  const add = (i: Issue) => issues.push(i);
  const check = (name: string, before: number, detail: () => string) => {
    const errs = issues.slice(before).filter((x) => x.severity === "error").length;
    checks.push({ name, passed: errs === 0, detail: errs ? `${errs} problem${errs > 1 ? "s" : ""}` : detail() });
  };
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const spec = data.spec;
  const els = spec.elements;
  const label = (i: number) => els[i]?.label ?? `element ${i + 1}`;

  // 1. Paper rules for each element
  let n0 = issues.length;
  const steps = els.map((e, i) => ({ e, i })).filter((x) => x.e.type === "step") as { e: StepSpec; i: number }[];
  const sorted = [...steps].sort((a, b) => a.e.x - b.e.x);
  for (const { e, i } of steps) {
    const L = label(i);
    if (e.x < 5) add({ severity: "error", code: "STEP_AT_EDGE", message: `${L} starts ${e.x.toFixed(1)} mm from the card's left edge; the paper left there is too thin to hold the card together.`, value: e.x, fix: "Keep at least 5 mm between a block and the card's edge: move it right." });
    if (e.x + e.width > W - 5) add({ severity: "error", code: "STEP_AT_EDGE", message: `${L} ends ${(W - e.x - e.width).toFixed(1)} mm from the card's right edge (the card is ${W} mm wide).`, value: W - e.x - e.width, fix: "Keep at least 5 mm between a block and the card's edge: move it left or make it narrower." });
    if (e.depth > D - 6) add({ severity: "error", code: "STEP_TOO_DEEP", message: `${L} is ${e.depth} mm deep, so its cut runs almost to the edge of the ${D} mm page.`, value: e.depth, fix: `Make it at most ${D - 6} mm deep.` });
    if (e.height > D - 6) add({ severity: "error", code: "STEP_TOO_TALL", message: `${L} is ${e.height} mm tall, so its cut runs almost to the edge of the ${D} mm page.`, value: e.height, fix: `Make it at most ${D - 6} mm tall.` });
    if (e.width < 8) add({ severity: "warning", code: "STEP_NARROW", message: `${L} is only ${e.width} mm wide and will be flimsy.`, value: e.width, fix: "Make blocks at least 8 mm wide." });
    if (e.depth < 5 || e.height < 5) add({ severity: "warning", code: "STEP_SMALL", message: `${L} is ${e.depth} mm deep and ${e.height} mm tall; under 5 mm it barely shows.`, fix: "Make depth and height at least 5 mm." });
    const r = e.roofHeight ?? 0;
    if (r > e.depth - 3) add({ severity: "error", code: "ROOF_TOO_TALL", message: `${L}'s roof is ${r} mm tall but the block is only ${e.depth} mm deep, so the roof would be cut out of the back page.`, value: r, fix: `Make the roof at most ${Math.max(0, e.depth - 3)} mm tall, or make the block deeper.` });
    const top = byId.get(`step-${i}-top`);
    const segs = top?.hinge?.segments ?? (top?.hinge ? [top.hinge] : []);
    const left = segs.length ? segs[0].b[0] - segs[0].a[0] : 0, right = segs.length > 1 ? segs[segs.length - 1].b[0] - segs[segs.length - 1].a[0] : left;
    if (top && (segs.length < (e.roof && e.roof !== "flat" ? 2 : 1) || Math.min(left, right) < ROOF_MARGIN - 0.5))
      add({ severity: "error", code: "ROOF_LEAVES_NO_FOLD", message: `${L}'s roof is so wide that the block's top is held by only ${Math.max(0, Math.min(left, right)).toFixed(1)} mm of fold on one side.`, fix: `Leave at least ${ROOF_MARGIN} mm of fold on each side of the roof.` });
  }
  for (let k = 1; k < sorted.length; k++) {
    const A = sorted[k - 1], B = sorted[k];
    const gap = B.e.x - (A.e.x + A.e.width);
    if (gap < 0) add({ severity: "error", code: "STEPS_OVERLAP", message: `${label(A.i)} and ${label(B.i)} overlap by ${(-gap).toFixed(1)} mm along the spine.`, value: -gap, fix: `Move ${label(B.i)} to x = ${(A.e.x + A.e.width + 4).toFixed(0)} mm or more.` });
    else if (gap < 3) add({ severity: "error", code: "STEPS_TOO_CLOSE", message: `Only ${gap.toFixed(1)} mm of paper between ${label(A.i)} and ${label(B.i)}: it will tear.`, value: gap, fix: "Leave at least 3 mm between blocks, or join them into one wider block." });
  }
  const vfolds = els.map((e, i) => ({ e, i })).filter((x) => x.e.type === "vfold") as { e: VFoldSpec; i: number }[];
  for (const { e, i } of vfolds) {
    const L = label(i);
    const a = e.angle ?? 45;
    if (a < 15 || a > 80) add({ severity: "error", code: "VFOLD_ANGLE", message: `${L} is glued at ${a}° to the spine; a V-fold needs 15° to 80°.`, value: a, fix: "Use 30° to 60°: smaller angles open wider and stand more upright." });
    if (e.at < 2 || e.at > W - 2) add({ severity: "error", code: "VFOLD_OFF_SPINE", message: `${L} sits at ${e.at} mm along a ${W} mm spine.`, value: e.at, fix: "Put `at` inside the card." });
    const right = byId.get(`v-${i}-right`), left = byId.get(`v-${i}-left`);
    if (!right || !left) { add({ severity: "error", code: "VFOLD_SHAPE_SPLIT", message: `${L}'s shape falls apart into several pieces when it is split along its centre fold.`, fix: "The shape must be one outline that crosses x = 0 from the base up." }); continue; }
    const o = (data.motions[right.id] as any).origin as Vec2;
    const loc = (poly: Vec2[]) => poly.map(([x, y]) => [x - o[0], y - o[1]] as Vec2);
    const rh = ridgeHeight(loc(right.outline), loc(left.outline));
    if (rh < Math.min(15, e.height * 0.4)) add({ severity: "error", code: "VFOLD_RIDGE_SHORT", message: `${L}'s centre fold is only ${rh.toFixed(1)} mm long, so it will not stand up straight.`, value: rh, fix: "The shape must be solid along its centre line from the base up." });
    for (const [side, poly] of [["right", right], ["left", left]] as const) {
      const base = baseLength(loc(poly.outline), side === "right" ? 1 : -1);
      const tab = byId.get(`v-${i}-tab-${side}`);
      const glue = tab ? Math.abs(tab.hinge!.b[0] - tab.hinge!.a[0]) : 0;
      if (!tab || glue < 10) add({ severity: "error", code: "VFOLD_TAB_SHORT", message: tab ? `${L}'s ${side} half is glued along only ${glue.toFixed(1)} mm.` : `${L}'s ${side} half is too narrow at its base (${base.toFixed(1)} mm from the centre fold) to take a glue tab.`, value: glue, fix: "Widen the bottom of the shape or the whole piece so each half has at least 15 mm of base from the centre fold." });
    }
    if ((e.tab ?? 9) < 6) add({ severity: "warning", code: "VFOLD_TAB_NARROW", message: `${L}'s glue tabs are ${e.tab} mm deep; under 6 mm they tend to peel.`, value: e.tab });
  }
  check("Paper rules", n0, () => [steps.length ? `${steps.length} block${steps.length === 1 ? "" : "s"}` : "", vfolds.length ? `${vfolds.length} V-fold${vfolds.length === 1 ? "" : "s"}` : ""].filter(Boolean).join(", ") + (steps.length ? ", at least 3 mm of paper between cuts" : ", glue tabs long enough"));
  // blocks that leave the card or overlap make a sheet that cannot be cut: fix those first
  const broken = issues.some((x) => x.code === "STEPS_OVERLAP") || steps.some(({ e }) => e.x < 0 || e.x + e.width > W || e.depth >= D || e.height >= D);
  if (broken) return finish();

  // 2. Outlines and the flat layout
  n0 = issues.length;
  for (const panel of p.panels) {
    if (panel.outline.length < 3 || area(panel.outline) < 1) add({ severity: "error", code: "PANEL_DEGENERATE", message: `${panel.label} has no area.`, panels: [panel.id] });
    else if (!isSimple(panel.outline)) add({ severity: "error", code: "PANEL_SELF_INTERSECTS", message: `${panel.label}'s outline crosses itself.`, panels: [panel.id], fix: "For a custom shape, list the points in order around it." });
    if (panel.hinge && panel.parent) {
      const parent = byId.get(panel.parent)!;
      for (const s of panel.hinge.segments ?? [panel.hinge]) {
        if (!segmentOnBoundary(panel.outline, s.a, s.b, 0.02) || !segmentOnBoundary(parent.outline, s.a, s.b, 0.02))
          add({ severity: "error", code: "HINGE_NOT_ON_PANEL", message: `The fold between ${panel.label} and ${parent.label} does not run along both of their edges.`, panels: [panel.id, parent.id] });
      }
    }
  }
  const boxes = p.panels.map((x) => bbox2(x.outline));
  for (let i = 0; i < p.panels.length; i++) for (let j = i + 1; j < p.panels.length; j++) {
    const A = boxes[i], B = boxes[j];
    if (A.maxX <= B.minX || B.maxX <= A.minX || A.maxY <= B.minY || B.maxY <= A.minY) continue;
    const ov = intersectionArea(p.panels[i].outline, p.panels[j].outline);
    if (ov > 0.5) add({ severity: "error", code: "FLAT_OVERLAP", message: `${p.panels[i].label} and ${p.panels[j].label} overlap by ${ov.toFixed(1)} mm² on the flat sheet.`, panels: [p.panels[i].id, p.panels[j].id], value: ov, fix: "Check that every block is inside the card and that custom roofs and shapes stay inside their own area." });
  }
  // windows stay inside their face with paper around them
  for (const panel of p.panels) for (const h of panel.holes ?? []) {
    const out = differenceArea(h, inset(panel.outline, 2));
    if (out > 0.3) add({ severity: "error", code: "WINDOW_AT_EDGE", message: `A window in ${panel.label} is closer than 2 mm to its edge.`, panels: [panel.id], fix: "Use fewer windows or a bigger face." });
  }
  // glue tabs land on paper
  for (const m of p.marks ?? []) {
    const target = (m.outline[0][1] + m.outline[1][1] + m.outline[2][1]) / 3 < 0 ? byId.get("page-1")! : byId.get("page-2")!;
    const off = differenceArea(m.outline, target.outline);
    if (off > 1) add({ severity: "error", code: "TAB_OFF_PAGE", message: `A glue tab of ${m.label ?? "a V-fold"} lands ${off.toFixed(0)} mm² off the paper (over a cut-out or past the page edge).`, value: off, fix: "Move the V-fold along the spine, away from the blocks, or make it smaller." });
  }
  check("Flat layout", n0, () => `${p.panels.length} panels, no overlap` + ((p.marks ?? []).length ? `, ${(p.marks ?? []).length} glue tabs land on the paper` : "") + (p.panels.some((x) => x.holes?.length) ? ", windows clear of the edges" : ""));

  // Sheet
  const flat = bbox2(p.panels.filter((x) => x.piece === "card").flatMap((x) => x.outline));
  const sheetName = opts.sheet ?? "A4";
  const s = Array.isArray(sheetName) ? sheetName : SHEETS[sheetName];
  if (s) {
    n0 = issues.length;
    const fits = (w: number, h: number) => (w + 10 <= s[0] && h + 10 <= s[1]) || (w + 10 <= s[1] && h + 10 <= s[0]);
    if (!fits(flat.w, flat.h)) add({ severity: "error", code: "SHEET_TOO_SMALL", message: `The open card is ${flat.w.toFixed(0)} × ${flat.h.toFixed(0)} mm and does not fit on ${Array.isArray(sheetName) ? "the sheet" : sheetName} (${s[0]} × ${s[1]} mm) with a 5 mm margin.`, fix: "Use a bigger sheet or a smaller card." });
    const all = bbox2(p.panels.flatMap((x) => x.outline));
    if (fits(flat.w, flat.h) && !fits(all.w, all.h)) add({ severity: "info", code: "PIECES_ON_SECOND_SHEET", message: "The V-fold pieces do not fit beside the card: cut them from a second sheet." });
    check(`Fits on ${Array.isArray(sheetName) ? "the sheet" : sheetName}`, n0, () => `card ${flat.w.toFixed(0)} × ${flat.h.toFixed(0)} mm open`);
  }
  if (issues.some((x) => x.severity === "error" && ["PANEL_DEGENERATE", "PANEL_SELF_INTERSECTS", "VFOLD_SHAPE_SPLIT"].includes(x.code))) return finish();

  // 3. Moves as one piece of paper: loops close and tabs stay flat at every angle
  n0 = issues.length;
  const pose = (theta: number) => {
    const T = cardTransforms(p, theta);
    return { T, at: (id: string, q: Vec2) => applyAffine(T.get(id)!, to3(q)) };
  };
  let worstTear = 0, worstAt = 0;
  for (const th of SWEEP) {
    const { T, at } = pose(th);
    for (const panel of p.panels) if (panel.hinge && panel.parent) for (const q of [panel.hinge.a, panel.hinge.b]) {
      const d = dist3(at(panel.id, q), at(panel.parent, q));
      if (d > worstTear) { worstTear = d; worstAt = th; }
    }
    for (const l of p.links ?? []) for (const q of [l.a, l.b]) {
      const d = dist3(at(l.panel, q), at(l.other, q));
      if (d > worstTear) { worstTear = d; worstAt = th; }
    }
    for (const g of data.glued) {
      const tg = T.get(g.target)!;
      const n: Vec3 = [tg.r[2], tg.r[5], tg.r[8]], o = tg.t;
      for (const q of byId.get(g.panel)!.outline) {
        const w = at(g.panel, q);
        const d = Math.abs(dot3(sub3(w, o), n));
        if (d > worstTear) { worstTear = d; worstAt = th; }
      }
    }
  }
  if (worstTear > 0.05) add({ severity: "error", code: "PAPER_TEARS", message: `The paper would stretch by ${worstTear.toFixed(2)} mm at ${worstAt}°: the pieces cannot move together.`, value: worstTear });
  check("Moves as one piece of paper", n0, () => `every fold and glue tab holds from closed to flat (${SWEEP.length} angles)`);

  // 4. Nothing collides while the card opens and closes
  n0 = issues.length;
  const adjacent = new Set<string>();
  const pair = (a: string, b: string) => { adjacent.add(`${a}|${b}`); adjacent.add(`${b}|${a}`); };
  for (const panel of p.panels) if (panel.parent) pair(panel.id, panel.parent);
  for (const l of p.links ?? []) pair(l.panel, l.other);
  for (const g of data.glued) pair(g.panel, g.target);
  // a V-fold half touches the page its neighbour half is glued to at the foot of the centre fold
  for (const { i } of vfolds) { pair(`v-${i}-right`, "page-2"); pair(`v-${i}-left`, "page-1"); pair(`v-${i}-tab-left`, `v-${i}-right`); pair(`v-${i}-tab-right`, `v-${i}-left`); }
  const shrink = 0.6;
  const local = new Map(p.panels.map((x) => {
    const ins = inset(x.outline, shrink);
    const idx = ins.length >= 3 ? triangulate(ins) : [];
    return [x.id, { ins, idx }];
  }));
  const reported = new Set<string>();
  for (const th of SWEEP) {
    const { T } = pose(th);
    const placed: Placed[] = p.panels.map((panel) => {
      const { ins, idx } = local.get(panel.id)!;
      const m = T.get(panel.id)!;
      const pts = ins.map((q) => applyAffine(m, to3(q)));
      const tris: Vec3[][] = [];
      for (let k = 0; k < idx.length; k += 3) tris.push([pts[idx[k]], pts[idx[k + 1]], pts[idx[k + 2]]]);
      const min: Vec3 = [Infinity, Infinity, Infinity], max: Vec3 = [-Infinity, -Infinity, -Infinity];
      for (const q of pts) for (let c = 0; c < 3; c++) { min[c] = Math.min(min[c], q[c]); max[c] = Math.max(max[c], q[c]); }
      return { panel, pts, tris, min, max };
    });
    for (let i = 0; i < placed.length; i++) for (let j = i + 1; j < placed.length; j++) {
      const A = placed[i], B = placed[j];
      const key = `${A.panel.id}|${B.panel.id}`;
      if (adjacent.has(key) || reported.has(key)) continue;
      let sep = false;
      for (let c = 0; c < 3; c++) if (A.max[c] < B.min[c] || B.max[c] < A.min[c]) sep = true;
      if (sep) continue;
      let hit = false;
      for (const ta of A.tris) { for (const tb of B.tris) if (trisIntersect(ta, tb)) { hit = true; break; } if (hit) break; }
      if (hit) {
        reported.add(key);
        add({ severity: "error", code: "COLLISION", message: `${A.panel.label} runs into ${B.panel.label} when the card is open at ${th}°.`, panels: [A.panel.id, B.panel.id], value: th, fix: collisionFix(p, A.panel, B.panel) });
      }
    }
  }
  check("Nothing collides while it opens and closes", n0, () => `checked every 4° from 4° to 180°`);

  // 5. Closes flat inside the card
  n0 = issues.length;
  {
    const { at } = pose(0);
    const worst = new Map<number, number>();
    for (const panel of p.panels) {
      const el = data.element[panel.id];
      if (el < 0) continue;
      for (const q of panel.outline) {
        const w = at(panel.id, q);
        const out = Math.max(-w[0], w[0] - W, -D - w[1], w[1]);
        if (out > (worst.get(el) ?? 0)) worst.set(el, out);
      }
    }
    for (const [el, out] of worst) {
      if (out <= 0.3) continue;
      const e = els[el];
      const fix = e.type === "step"
        ? `Depth + height + roof must be at most ${D} mm on this ${D} mm page (now ${(e.depth + e.height + (e.roofHeight ?? 0)).toFixed(0)} mm): lower the block or its roof, or make it shallower.`
        : `Make it about ${Math.ceil(out + 2)} mm shorter, or move it ${Math.ceil(out + 2)} mm away from the edge it crosses, or glue it at a different angle.`;
      add({ severity: "error", code: "STICKS_OUT", message: `${label(el)} sticks ${out.toFixed(1)} mm out of the card when it is closed.`, value: out, fix });
    }
  }
  check("Closes flat inside the card", n0, () => `everything stays inside the ${W} × ${D} mm closed card`);

  // 6. How it looks when open
  const shown = pose(data.display);
  let hMax = 0, depthMax = 0;
  for (const panel of p.panels) {
    if (data.element[panel.id] < 0) continue;
    for (const q of panel.outline) {
      const w = shown.at(panel.id, q);
      if (data.display === 180) hMax = Math.max(hMax, w[2]);
      else { hMax = Math.max(hMax, w[2]); depthMax = Math.max(depthMax, -w[1]); }
    }
  }
  if (steps.length && vfolds.length) add({ severity: "info", code: "MIXED_ANGLES", message: "This card mixes blocks (they stand at 90° and lie flat at 180°) with V-folds (they stand best at 180°). It is shown at 90°." });
  checks.push({ name: "Stands up when open", passed: true, detail: data.display === 90 ? `blocks stand up to ${hMax.toFixed(0)} mm tall and ${depthMax.toFixed(0)} mm out from the back page at 90°` : `stands ${hMax.toFixed(0)} mm tall when the card is open flat` });

  return finish();

  function finish(): Report {
    const errors = issues.filter((x) => x.severity === "error").length;
    const warnings = issues.filter((x) => x.severity === "warning").length;
    const ok = errors === 0;
    const all = bbox2(p.panels.flatMap((x) => x.outline));
    const cut = cutSegments(p);
    const glueArea = p.panels.filter((x) => x.role === "glue").reduce((s2, x) => s2 + area(x.outline), 0);
    const rr = (x: number) => Math.round(x * 10) / 10;
    return {
      ok,
      summary: ok
        ? `Opens and closes correctly: ${checks.length} checks passed${warnings ? `, ${warnings} warning${warnings > 1 ? "s" : ""}` : ""}.`
        : `${errors} problem${errors > 1 ? "s" : ""} found${warnings ? ` and ${warnings} warning${warnings > 1 ? "s" : ""}` : ""}. Fix them and check again.`,
      checks,
      issues,
      measurements: {
        sheet: { width: rr(all.w), height: rr(all.h) },
        boardArea: rr(p.panels.reduce((s2, x) => s2 + area(x.outline) - (x.holes ?? []).reduce((h2, hh) => h2 + area(hh), 0), 0)),
        cutLength: rr(totalLength(cut)),
        creaseLength: rr(totalLength(creases(p))),
        glueArea: rr(glueArea),
        panels: p.panels.length,
        pieces: [],
      },
    };
  }
}

function collisionFix(p: Pattern, a: Panel, b: Panel): string {
  const ea = p.card!.element[a.id], eb = p.card!.element[b.id];
  if (ea >= 0 && eb >= 0 && ea !== eb) return "Move one of them further along the spine, make it smaller, or give both V-folds the same angle (V-folds with the same angle move in parallel and never meet).";
  return "Make the piece smaller or move it along the spine.";
}
