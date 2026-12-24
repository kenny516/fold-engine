import type { Material } from "../pattern.js";
import { PatternBuilder, tray, tube } from "./build.js";
import { Template, Params, num, auto, r1 } from "./types.js";

export const openTray: Template = {
  id: "tray",
  name: "Open tray",
  summary: "A base with four walls, corners held by glue flaps on the inside. No lid.",
  useFor: "Trays, desk organisers, sorting boxes, plant pot trays, inserts that go inside another box.",
  params: [
    { name: "length", type: "number", unit: "mm", default: 160, min: 10, max: 800, description: "Inside length (front width)." },
    { name: "width", type: "number", unit: "mm", default: 110, min: 10, max: 800, description: "Inside width (front to back)." },
    { name: "height", type: "number", unit: "mm", default: 40, min: 5, max: 400, description: "Inside height of the walls." },
    { name: "glue", type: "number", unit: "mm", default: 0, min: 0, max: 80, description: "Corner flap width. 0 = auto." },
  ],
  build(p: Params, m: Material) {
    const t = m.thickness;
    const L = num(p, "length"), W = num(p, "width"), H = num(p, "height");
    const a = L + t, bb = W + t, h = H + t;
    const g = auto(p, "glue", Math.max(10, Math.min(20, h * 0.6, a * 0.3, bb * 0.3)));
    const B = new PatternBuilder();
    const sF = B.step("Fold the corner flaps");
    const sW = B.step("Raise the walls and glue the corners");
    tray({ b: B, piece: "tray", prefix: "", x0: 0, y0: 0, a, bb, hFront: h, hBack: h, hSide: h, t, glueWidth: g, stepFlaps: sF, stepWalls: sW });
    B.pieces.push({ id: "tray", label: "Tray", root: "base" });
    B.expect.tray = { bbox: [a, bb, h], faces: 5 };
    B.notes.push(`Inside ${r1(L)} × ${r1(W)} × ${r1(H)} mm. Corner flaps ${r1(g)} mm.`);
    return B.finish(`Open tray ${r1(L)}×${r1(W)}×${r1(H)} mm`, "tray", { ...p }, m, { front: "front", caption: `Inside ${r1(L)} × ${r1(W)} × ${r1(H)} mm` });
  },
};

export const telescope: Template = {
  id: "telescope",
  name: "Box with lid (telescope)",
  summary: "Two trays: a base and a slightly larger lid that slides over it. Two pieces of board.",
  useFor: "Gift boxes, shoe boxes, jewellery, puzzles, keepsakes: anything that should open by lifting a lid.",
  params: [
    { name: "length", type: "number", unit: "mm", default: 120, min: 10, max: 800, description: "Inside length of the base." },
    { name: "width", type: "number", unit: "mm", default: 120, min: 10, max: 800, description: "Inside width of the base." },
    { name: "height", type: "number", unit: "mm", default: 60, min: 5, max: 400, description: "Inside height of the base." },
    { name: "lidDepth", type: "number", unit: "mm", default: 0, min: 0, max: 400, description: "Lid wall height. 0 = auto (about 40% of the height). Equal to height for a full-depth lid." },
    { name: "clearance", type: "number", unit: "mm", default: 0.5, min: 0, max: 5, description: "Play between the base and the lid on each side." },
  ],
  build(p: Params, m: Material) {
    const t = m.thickness;
    const L = num(p, "length"), W = num(p, "width"), H = num(p, "height"), c = num(p, "clearance");
    const a = L + t, bb = W + t, h = H + t;
    const hl = auto(p, "lidDepth", Math.max(12, h * 0.4));
    const al = a + 2 * t + 2 * c, bl = bb + 2 * t + 2 * c;
    const B = new PatternBuilder();
    const gB = Math.max(10, Math.min(20, h * 0.6, a * 0.3, bb * 0.3));
    const gL = Math.max(8, Math.min(20, hl * 0.6, al * 0.3, bl * 0.3));
    const s1 = B.step("Fold the base corner flaps");
    const s2 = B.step("Raise the base walls");
    const s3 = B.step("Fold the lid corner flaps");
    const s4 = B.step("Raise the lid walls");
    const s5 = B.step("Put the lid on");
    const base = tray({ b: B, piece: "base", prefix: "b-", x0: 0, y0: 0, a, bb, hFront: h, hBack: h, hSide: h, t, glueWidth: gB, stepFlaps: s1, stepWalls: s2, labels: { base: "Base bottom" } });
    // Lid laid out to the right of the base, sharing the same baseline.
    const gap = 8;
    const lx = a + h + gap + hl + gL;
    const lid = tray({ b: B, piece: "lid", prefix: "l-", x0: lx, y0: (bb - bl) / 2, a: al, bb: bl, hFront: hl, hBack: hl, hSide: hl, t, glueWidth: gL, stepFlaps: s3, stepWalls: s4, labels: { base: "Lid top", front: "Lid front", back: "Lid back", left: "Lid left", right: "Lid right" } });
    B.pieces.push({ id: "base", label: "Base", root: "b-base" });
    B.pieces.push({
      id: "lid", label: "Lid", root: "l-base", poseStep: s5,
      pose: { axis: [1, 0, 0], pivot: [lid.cx, lid.cy, 0], angle: 180, translate: [base.cx - lid.cx, base.cy - lid.cy, -(h + t)], lift: 30, approach: [0, 0, -(hl + 25)] },
    });
    B.expect.base = { bbox: [a, bb, h], faces: 5 };
    B.expect.lid = { bbox: [al, bl, hl], faces: 5 };
    B.notes.push(`Base inside ${r1(L)} × ${r1(W)} × ${r1(H)} mm. Lid inside ${r1(al - t)} × ${r1(bl - t)} × ${r1(hl - t)} mm with ${c} mm play.`);
    return B.finish(`Box with lid ${r1(L)}×${r1(W)}×${r1(H)} mm`, "telescope", { ...p }, m, { front: "b-front", caption: `Inside ${r1(L)} × ${r1(W)} × ${r1(H)} mm` });
  },
};

export const drawer: Template = {
  id: "drawer",
  name: "Drawer box (matchbox)",
  summary: "A tray that slides inside a glued sleeve. Two pieces of board.",
  useFor: "Matchbox-style packaging, card decks, jewellery, chocolates, small kits, premium unboxing.",
  params: [
    { name: "length", type: "number", unit: "mm", default: 110, min: 15, max: 600, description: "Inside length of the tray (the sliding direction)." },
    { name: "width", type: "number", unit: "mm", default: 70, min: 10, max: 600, description: "Inside width of the tray." },
    { name: "height", type: "number", unit: "mm", default: 30, min: 5, max: 300, description: "Inside height of the tray." },
    { name: "clearance", type: "number", unit: "mm", default: 0.6, min: 0, max: 5, description: "Play between the tray and the sleeve on each side." },
    { name: "open", type: "number", unit: "%", default: 40, min: 0, max: 90, description: "How far the drawer is pulled out in the preview." },
  ],
  build(p: Params, m: Material) {
    const t = m.thickness;
    const L = num(p, "length"), W = num(p, "width"), H = num(p, "height"), c = num(p, "clearance");
    const a = W + t, bb = L + t, h = H + t; // tray: x = width, y = length (sliding axis)
    const B = new PatternBuilder();
    const gT = Math.max(10, Math.min(18, h * 0.6, a * 0.3));
    const s1 = B.step("Fold the tray corner flaps");
    const s2 = B.step("Raise the tray walls");
    const s3 = B.step("Fold the sleeve glue flap");
    const s4 = B.step("Fold the sleeve and glue it");
    const s5 = B.step("Slide the tray in");
    const tr = tray({ b: B, piece: "tray", prefix: "t-", x0: 0, y0: 0, a, bb, hFront: h, hBack: h, hSide: h, t, glueWidth: gT, stepFlaps: s1, stepWalls: s2, labels: { base: "Tray bottom", front: "Tray front", back: "Tray back", left: "Tray left", right: "Tray right" } });
    // Sleeve: Top | Side | Bottom | Side, glue flap on the left of the top. Bottom stays flat.
    const ws = a + 2 * t + 2 * c, hs = h + 2 * t + 2 * c, ls = bb;
    const gS = Math.min(hs * 0.85, Math.max(10, Math.min(15, ws * 0.3)));
    const sx = a + h + 10 + gS + 8;
    const sl = tube({
      b: B, piece: "sleeve", prefix: "s", x0: sx, y0: 0, widths: [ws, hs, ws, hs],
      labels: ["Sleeve top", "Sleeve side", "Sleeve bottom", "Sleeve side"], height: ls, root: 2, angle: 90,
      glueWidth: gS, glueTaper: Math.min(gS * 0.5, 5), stepGlue: s3, stepWalls: s4,
    });
    const scx = sl.xs[2] + ws / 2;
    const open = (num(p, "open") / 100) * bb;
    B.pieces.push({ id: "tray", label: "Tray", root: "t-base" });
    B.pieces.push({
      id: "sleeve", label: "Sleeve", root: "s2", poseStep: s5,
      pose: { axis: [0, 0, 1], pivot: [scx, ls / 2, 0], angle: 0, translate: [tr.cx - scx, open, t + c], lift: hs + 20, approach: [0, bb + 15 - open, 0] },
    });
    B.expect.tray = { bbox: [a, bb, h], faces: 5 };
    B.expect.sleeve = { bbox: [ws, hs, ls], faces: 4 };
    B.notes.push(`Tray inside ${r1(W)} × ${r1(L)} × ${r1(H)} mm. Sleeve inside ${r1(ws - t)} × ${r1(hs - t)} mm, ${c} mm play.`);
    return B.finish(`Drawer box ${r1(L)}×${r1(W)}×${r1(H)} mm`, "drawer", { ...p }, m, { front: "t-front", caption: `Drawer inside ${r1(L)} × ${r1(W)} × ${r1(H)} mm` });
  },
};

export const display: Template = {
  id: "display",
  name: "Counter display",
  summary: "An open tray with a low front, sloped sides and a tall back with a rounded header for a logo.",
  useFor: "Point-of-sale displays, product stands on a counter, card or flyer holders, shelf-ready trays.",
  params: [
    { name: "length", type: "number", unit: "mm", default: 160, min: 30, max: 800, description: "Inside length (front width)." },
    { name: "width", type: "number", unit: "mm", default: 90, min: 20, max: 800, description: "Inside depth, front to back." },
    { name: "front", type: "number", unit: "mm", default: 40, min: 5, max: 400, description: "Front wall height." },
    { name: "back", type: "number", unit: "mm", default: 90, min: 10, max: 600, description: "Back wall height where the sides meet it." },
    { name: "header", type: "number", unit: "mm", default: 60, min: 0, max: 600, description: "Extra height of the back panel above the sides (the header for a logo)." },
  ],
  build(p: Params, m: Material) {
    const t = m.thickness;
    const L = num(p, "length"), W = num(p, "width"), hf = num(p, "front") + t, hb = num(p, "back") + t, hh = num(p, "header");
    const a = L + t, bb = W + t;
    const B = new PatternBuilder();
    const g = Math.max(10, Math.min(20, hf * 0.6, a * 0.25, bb * 0.3));
    const sF = B.step("Fold the corner flaps");
    const sW = B.step("Raise the walls and glue the corners");
    tray({ b: B, piece: "display", prefix: "", x0: 0, y0: 0, a, bb, hFront: hf, hBack: hb + hh, hSide: hb, slopedSides: true, t, glueWidth: g, stepFlaps: sF, stepWalls: sW, backRadius: hh > 0 ? Math.min(hh * 0.5, a * 0.15, 30) : 0, labels: { back: "Back and header" } });
    B.pieces.push({ id: "display", label: "Display", root: "base" });
    B.expect.display = { bbox: [a, bb, Math.max(hf, hb + hh)] };
    B.notes.push(`Inside ${r1(L)} × ${r1(W)} mm, front ${r1(hf - t)} mm, back ${r1(hb - t)} mm, header ${r1(hh)} mm.`);
    return B.finish(`Counter display ${r1(L)}×${r1(W)} mm`, "display", { ...p }, m, { front: "front", caption: `Inside ${r1(L)} × ${r1(W)} mm, front ${r1(hf - t)} mm, back ${r1(hb - t)} mm` });
  },
};
