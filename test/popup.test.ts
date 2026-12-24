import { test } from "node:test";
import assert from "node:assert/strict";
import { buildCard, validateCard, cardTransforms, CARD_PRESETS, toSvg, toDxf, toCardPreviewHtml, CardError } from "../src/index.js";
import { applyAffine, dist3 } from "../src/geometry/vec.js";
import type { Pattern } from "../src/index.js";

const errors = (spec: unknown) => validateCard(buildCard(spec)).issues.filter((i) => i.severity === "error").map((i) => i.code);

test("every example card opens and closes correctly", () => {
  for (const [k, v] of Object.entries(CARD_PRESETS)) {
    const r = validateCard(buildCard(v.spec));
    assert.equal(r.ok, true, `${k}: ${r.issues.map((i) => i.message).join("; ")}`);
  }
});

function worstGap(p: Pattern, theta: number): number {
  const T = cardTransforms(p, theta);
  const at = (id: string, q: [number, number]) => applyAffine(T.get(id)!, [q[0], q[1], 0]);
  let worst = 0;
  for (const x of p.panels) if (x.parent && x.hinge) for (const q of [x.hinge.a, x.hinge.b]) worst = Math.max(worst, dist3(at(x.id, q), at(x.parent, q)));
  for (const l of p.links ?? []) for (const q of [l.a, l.b]) worst = Math.max(worst, dist3(at(l.panel, q), at(l.other, q)));
  return worst;
}

test("blocks and V-folds keep every fold together at every opening angle", () => {
  for (const v of Object.values(CARD_PRESETS)) {
    const p = buildCard(v.spec);
    for (let a = 0; a <= 180; a += 7.5) assert.ok(worstGap(p, a) < 1e-6, `${v.spec.name} at ${a}°`);
  }
});

test("a block stands upright at 90° and lies flat at 180°", () => {
  const p = buildCard({ elements: [{ type: "step", x: 30, width: 40, depth: 25, height: 35 }] });
  const at = (theta: number, id: string, q: [number, number]) => applyAffine(cardTransforms(p, theta).get(id)!, [q[0], q[1], 0]);
  // top front corner of the block: 25 mm out from the back page, 35 mm up
  const corner = at(90, "step-0-front", [30, 10]);
  assert.ok(Math.abs(corner[1] + 25) < 1e-9 && Math.abs(corner[2] - 35) < 1e-9, String(corner));
  assert.ok(Math.abs(at(180, "step-0-top", [50, 30])[2]) < 1e-9);
});

test("random cards are either correct or explain what to fix", () => {
  let seed = 99;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const roofs = ["flat", "gable", "arch", "tiers", "spire", "crenels", "sawtooth"];
  const shapes = ["tree", "forest", "mountains", "heart", "house", "castle", "rect"];
  let ok = 0;
  for (let k = 0; k < 120; k++) {
    const elements: any[] = [];
    if (k % 2) {
      let x = 6 + rnd() * 8;
      while (x < 120) {
        const width = 12 + rnd() * 30, depth = 10 + rnd() * 30, height = 15 + rnd() * 45;
        elements.push({ type: "step", x: Math.round(x), width: Math.round(width), depth: Math.round(depth), height: Math.round(height), roof: roofs[Math.floor(rnd() * roofs.length)], windows: rnd() < 0.5 ? { rows: 1 + Math.floor(rnd() * 3), cols: 1 + Math.floor(rnd() * 2) } : undefined, door: rnd() < 0.3 });
        x += width + 4 + rnd() * 6;
      }
    } else {
      const angle = 40 + Math.round(rnd() * 30);
      for (const at of [110, 70, 35]) elements.push({ type: "vfold", at, angle, width: 40 + Math.round(rnd() * 60), height: 25 + Math.round(rnd() * 40), shape: shapes[Math.floor(rnd() * shapes.length)] });
    }
    const r = validateCard(buildCard({ elements }));
    if (r.ok) ok++;
    for (const i of r.issues.filter((x) => x.severity === "error")) assert.ok(i.fix || i.code === "COLLISION", `${i.code} has no fix: ${i.message}`);
  }
  assert.ok(ok > 30, `only ${ok} of 120 random cards passed`);
});

test("a block too tall for the page is caught when the card closes", () => {
  assert.ok(errors({ elements: [{ type: "step", x: 40, width: 30, depth: 50, height: 60 }] }).includes("STICKS_OUT"));
});

test("a V-fold that sticks out of the closed card is caught", () => {
  assert.ok(errors({ elements: [{ type: "vfold", at: 20, angle: 50, width: 60, height: 70, shape: "tree" }] }).includes("STICKS_OUT"));
});

test("V-folds at different angles that hit each other are caught", () => {
  const codes = errors({ elements: [
    { type: "vfold", at: 100, angle: 70, width: 80, height: 60, shape: "rect" },
    { type: "vfold", at: 85, angle: 30, width: 50, height: 40, shape: "rect" },
  ] });
  assert.ok(codes.includes("COLLISION"), codes.join(","));
});

test("paper rules: blocks too close, roof too tall, block at the edge", () => {
  assert.ok(errors({ elements: [{ type: "step", x: 20, width: 30, depth: 20, height: 30 }, { type: "step", x: 51, width: 30, depth: 20, height: 30 }] }).includes("STEPS_TOO_CLOSE"));
  assert.ok(errors({ elements: [{ type: "step", x: 20, width: 30, depth: 10, height: 30, roof: "gable", roofHeight: 15 }] }).includes("ROOF_TOO_TALL"));
  assert.ok(errors({ elements: [{ type: "step", x: 2, width: 30, depth: 20, height: 30 }] }).includes("STEP_AT_EDGE"));
});

test("a glue tab over a cut-out is caught", () => {
  const codes = errors({ elements: [
    { type: "step", x: 60, width: 50, depth: 40, height: 40 },
    { type: "vfold", at: 50, angle: 45, width: 60, height: 30, shape: "rect" },
  ] });
  assert.ok(codes.includes("TAB_OFF_PAGE"), codes.join(","));
});

test("bad input is rejected with clear messages", () => {
  assert.throws(() => buildCard({ elements: [{ type: "box" }] }), CardError);
  assert.throws(() => buildCard({ elements: [] }), /non-empty/);
  assert.throws(() => buildCard({ elements: [{ type: "step", x: 10, width: 20, depth: 10 }] }), /height/);
});

test("card exports: dieline with mountain and valley folds, windows, glue marks, DXF and preview", () => {
  const p = buildCard(CARD_PRESETS["old-town"].spec);
  const svg = toSvg(p);
  assert.match(svg, /Valley fold/);
  assert.match(svg, /Mountain fold/);
  assert.match(svg, /<g id="cut"/);
  const f = buildCard(CARD_PRESETS.forest.spec);
  assert.match(toSvg(f), /glue-marks/);
  assert.match(toDxf(f), /REVERSE_CREASE/);
  const html = toCardPreviewHtml(p, validateCard(p));
  assert.match(html, /Old town/);
  assert.match(html, /__CARD__/);
});
