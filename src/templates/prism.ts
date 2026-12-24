import type { Vec2 } from "../geometry/vec.js";
import { sub2, add2, scale2, norm2 } from "../geometry/vec.js";
import type { Material } from "../pattern.js";
import { PatternBuilder, flap, regularOnEdge, tube } from "./build.js";
import { Template, Params, num, auto, r1 } from "./types.js";

export const prism: Template = {
  id: "prism",
  name: "Prism box (hexagon, octagon...)",
  summary: "A tube with 3 to 12 sides closed by a polygon lid with a tuck flap at each end.",
  useFor: "Hexagonal gift boxes, candle and tea tins replacements, eye-catching retail packaging, triangle boxes for chocolate bars.",
  params: [
    { name: "sides", type: "integer", default: 6, min: 3, max: 12, description: "Number of sides." },
    { name: "diameter", type: "number", unit: "mm", default: 70, min: 10, max: 600, description: "Inside width measured across two flat sides (for an odd number of sides: twice the inside apothem)." },
    { name: "height", type: "number", unit: "mm", default: 90, min: 10, max: 800, description: "Inside height." },
    { name: "tuck", type: "number", unit: "mm", default: 0, min: 0, max: 200, description: "Tuck flap depth. 0 = auto." },
  ],
  build(p: Params, m: Material) {
    const t = m.thickness;
    const n = num(p, "sides"), D = num(p, "diameter"), H = num(p, "height");
    const apo = (D + t) / 2;
    const s = 2 * apo * Math.tan(Math.PI / n);
    const h = H + t;
    const tk = auto(p, "tuck", Math.min(((h - 2) / 2) * 0.9, Math.max(8, Math.min(25, s * 0.45, h * 0.3))));
    const g = Math.min(s * 0.85, Math.max(8, Math.min(15, s * 0.35)));
    const B = new PatternBuilder();
    const sGlue = B.step("Fold the glue flap in");
    const sWalls = B.step("Fold the walls and glue the tube");
    const sTuckBot = B.step("Bend the bottom tuck flap");
    const sLidBot = B.step("Close the bottom");
    const sTuckTop = B.step("Bend the top tuck flap");
    const sLidTop = B.step("Close the top");
    const sStand = B.step("Stand it up");
    const root = Math.floor(n / 2);
    const tb = tube({
      b: B, piece: "box", prefix: "w", x0: 0, y0: 0, widths: Array(n).fill(s),
      labels: Array.from({ length: n }, (_, i) => `Side ${i + 1}`), height: h, root, angle: 360 / n,
      glueWidth: g, glueTaper: Math.min(g * 0.5, 4, s * 0.2), stepGlue: sGlue, stepWalls: sWalls,
    });
    const xr = tb.xs[root];
    const clear = Math.min(t * 1.5, s * 0.2);
    const lid = (id: string, top: boolean) => {
      const y = top ? h : 0;
      const A: Vec2 = [xr, y], Bp: Vec2 = [xr + s, y];
      const nn: Vec2 = top ? [0, 1] : [0, -1];
      const poly = regularOnEdge(A, Bp, nn, n);
      B.add({
        id, label: top ? "Top lid" : "Bottom lid", role: "lid", piece: "box", outline: poly.outline,
        parent: `w${root}`, hinge: { a: A, b: Bp }, angle: 90, step: top ? sLidTop : sLidBot,
      });
      // tuck flap on the edge most opposite the hinge
      const j = Math.floor(n / 2);
      const P = poly.outline[j], Q = poly.outline[(j + 1) % n];
      const mid = scale2(add2(P, Q), 0.5);
      const out = norm2(sub2(mid, poly.center));
      const f = flap(P, Q, out, tk, { insetA: clear, insetB: clear, taperA: Math.min(2, s * 0.05), taperB: Math.min(2, s * 0.05), radius: Math.min(tk * 0.4, 5) });
      B.add({
        id: `${id}-tuck`, label: top ? "Top tuck flap" : "Bottom tuck flap", role: "tuck", piece: "box", outline: f.outline,
        parent: id, hinge: f.hinge, angle: 90, step: top ? sTuckTop : sTuckBot, layer: 2, // slides in over the glue flap when they meet
      });
    };
    lid("lidTop", true);
    lid("lidBot", false);
    B.pieces.push({
      id: "box", label: "Box", root: `w${root}`, poseStep: sStand,
      pose: { axis: [1, 0, 0], pivot: [xr + s / 2, 0, 0], angle: -90, translate: [0, 0, 0] },
    });
    B.notes.push(`${n} sides of ${r1(s)} mm, inside ${r1(D)} mm across flats, ${r1(H)} mm high. Tuck ${r1(tk)} mm.`);
    return B.finish(`${n}-sided prism box ${r1(D)}×${r1(H)} mm`, "prism", { ...p }, m, { front: `w${root}`, caption: `${n} sides · ${r1(D)} mm across · ${r1(H)} mm high` });
  },
};
