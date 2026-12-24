import type { Vec2 } from "../geometry/vec.js";
import type { Material } from "../pattern.js";
import { PatternBuilder, flap, rect, tube } from "./build.js";
import { Template, Params, num, auto, r1 } from "./types.js";

const dims = [
  { name: "length", type: "number", unit: "mm", default: 60, min: 10, max: 600, description: "Inside length: width of the front panel." },
  { name: "width", type: "number", unit: "mm", default: 40, min: 10, max: 600, description: "Inside width: depth from front to back." },
  { name: "height", type: "number", unit: "mm", default: 100, min: 10, max: 800, description: "Inside height." },
  { name: "tuck", type: "number", unit: "mm", default: 0, min: 0, max: 200, description: "Tuck flap depth. 0 = auto (about a third of the width, 8 to 25 mm)." },
  { name: "glue", type: "number", unit: "mm", default: 0, min: 0, max: 60, description: "Glue flap width. 0 = auto (12 to 15 mm)." },
  { name: "dust", type: "number", unit: "mm", default: 0, min: 0, max: 300, description: "Dust flap depth. 0 = auto (about 40% of the length)." },
] as const;

function build(kind: "reverse" | "straight", p: Params, m: Material) {
  const t = m.thickness;
  const L = num(p, "length"), W = num(p, "width"), H = num(p, "height");
  const a = L + t, bw = W + t, h = H + t;
  // both tucks slide along the same wall on a straight tuck box, so together they must fit its height
  const tuckRoom = kind === "straight" ? (h - 2) / 2 : h - 2;
  const tk = auto(p, "tuck", Math.min(tuckRoom * 0.9, Math.max(8, Math.min(25, bw * 0.35))));
  const g = auto(p, "glue", Math.min(bw * 0.85, Math.max(10, Math.min(15, Math.min(a, bw) * 0.3))));
  const dd = auto(p, "dust", Math.min(a * 0.4, bw * 1.2, 60));
  const B = new PatternBuilder();
  const piece = "box";
  const sGlue = B.step("Fold the glue flap in");
  const sWalls = B.step("Fold the walls and glue the tube");
  const sDustBot = B.step("Fold the bottom dust flaps in");
  const sTuckBot = B.step("Bend the bottom tuck flap");
  const sLidBot = B.step("Close the bottom");
  const sDustTop = B.step("Fold the top dust flaps in");
  const sTuckTop = B.step("Bend the top tuck flap");
  const sLidTop = B.step("Close the top");
  const sStand = B.step("Stand it up");

  // Walls: Front | Side L | Back | Side R, glue flap left of the front. Back stays flat.
  const tb = tube({
    b: B, piece, prefix: "w", x0: 0, y0: 0, widths: [a, bw, a, bw],
    labels: ["Front", "Left side", "Back", "Right side"], height: h, root: 2, angle: 90,
    glueWidth: g, glueTaper: Math.min(g * 0.5, 5), stepGlue: sGlue, stepWalls: sWalls,
  });
  const [xF, xL, xB, xR] = tb.xs;
  const front = "w0", back = "w2", sideL = "w1", sideR = "w3";

  const lidRadius = Math.min(tk * 0.45, 6);
  const clear = t * 1.5;
  // Top lid on the back, tuck goes down inside the front.
  B.add({
    id: "lidTop", label: "Top lid", role: "lid", piece, outline: rect(xB, h, xB + a, h + bw),
    parent: back, hinge: { a: [xB, h], b: [xB + a, h] }, angle: 90, step: sLidTop,
  });
  const tt = flap([xB, h + bw], [xB + a, h + bw], [0, 1], tk, { insetA: clear, insetB: clear, taperA: 1, taperB: 1, radius: lidRadius });
  B.add({ id: "tuckTop", label: "Top tuck flap", role: "tuck", piece, outline: tt.outline, parent: "lidTop", hinge: tt.hinge, angle: 90, step: sTuckTop, layer: 1 });

  // Bottom lid: on the front (reverse tuck) or on the back (straight tuck).
  const xBot = kind === "reverse" ? xF : xB;
  const botParent = kind === "reverse" ? front : back;
  B.add({
    id: "lidBot", label: "Bottom lid", role: "lid", piece, outline: rect(xBot, -bw, xBot + a, 0),
    parent: botParent, hinge: { a: [xBot, 0], b: [xBot + a, 0] }, angle: 90, step: sLidBot,
  });
  const bt = flap([xBot, -bw], [xBot + a, -bw], [0, -1], tk, { insetA: clear, insetB: clear, taperA: 1, taperB: 1, radius: lidRadius });
  B.add({ id: "tuckBot", label: "Bottom tuck flap", role: "tuck", piece, outline: bt.outline, parent: "lidBot", hinge: bt.hinge, angle: 90, step: sTuckBot, layer: 1 });

  // Dust flaps on the side walls. The end next to the wall the tuck slides along gets extra clearance.
  // Side L: front at x = xL (left end). Side R: front at x = xR + bw (right end).
  const taper = Math.min(dd * 0.45, bw * 0.3);
  const dust = (id: string, side: string, x0: number, top: boolean, frontAtStart: boolean, tuckAlongFront: boolean) => {
    const y = top ? h : 0;
    const n: Vec2 = top ? [0, 1] : [0, -1];
    const A: Vec2 = [x0, y], Bp: Vec2 = [x0 + bw, y];
    // which end of A→B meets the wall the tuck slides down?
    const tuckEndIsA = frontAtStart === tuckAlongFront;
    const f = flap(A, Bp, n, dd, {
      insetA: tuckEndIsA ? clear : t * 0.5, insetB: tuckEndIsA ? t * 0.5 : clear,
      taperA: tuckEndIsA ? taper : taper * 0.35, taperB: tuckEndIsA ? taper * 0.35 : taper,
      radius: Math.min(dd * 0.25, 4),
    });
    B.add({
      id, label: `${top ? "Top" : "Bottom"} dust flap (${side})`, role: "dust", piece, outline: f.outline,
      parent: side === "left" ? sideL : sideR, hinge: f.hinge, angle: 90, step: top ? sDustTop : sDustBot, layer: 1,
    });
  };
  const botTuckAlongFront = kind === "straight"; // reverse: bottom lid on front, its tuck slides inside the back
  dust("dustTopL", "left", xL, true, true, true);
  dust("dustTopR", "right", xR, true, false, true);
  dust("dustBotL", "left", xL, false, true, botTuckAlongFront);
  dust("dustBotR", "right", xR, false, false, botTuckAlongFront);

  B.pieces.push({
    id: piece, label: "Box", root: back, poseStep: sStand,
    pose: { axis: [1, 0, 0], pivot: [xB + a / 2, 0, 0], angle: -90, translate: [0, 0, 0] },
  });
  B.expect[piece] = { bbox: [a, bw, h], faces: 6 };
  B.notes.push(`Inside ${r1(L)} × ${r1(W)} × ${r1(H)} mm (panels add ${t} mm for the board). Tuck ${r1(tk)} mm, glue flap ${r1(g)} mm, dust flaps ${r1(dd)} mm.`);
  const name = kind === "reverse" ? "Reverse tuck end box" : "Straight tuck end box";
  return B.finish(`${name} ${r1(L)}×${r1(W)}×${r1(H)} mm`, kind === "reverse" ? "reverse-tuck-end" : "straight-tuck-end", { ...p }, m, { front: front, caption: `Inside ${r1(L)} × ${r1(W)} × ${r1(H)} mm` });
}

export const reverseTuckEnd: Template = {
  id: "reverse-tuck-end",
  name: "Reverse tuck end box",
  summary: "The classic retail carton: a glued tube with a tuck lid at each end, top lid hinged on the back and bottom lid on the front.",
  useFor: "Cosmetics, candles, tea, small electronics, soap: any light product in a rectangular carton. The most common folding carton.",
  params: [...dims],
  build: (p, m) => build("reverse", p, m),
};

export const straightTuckEnd: Template = {
  id: "straight-tuck-end",
  name: "Straight tuck end box",
  summary: "Like the reverse tuck end, but both lids are hinged on the back panel so they open the same way.",
  useFor: "Cartons with a window or print on the front that must not be cut by a lid fold, and boxes opened from the front at both ends.",
  params: [...dims],
  build: (p, m) => build("straight", p, m),
};
