import { test } from "node:test";
import assert from "node:assert/strict";
import { TEMPLATES, buildFromTemplate, validate, toSvg, toDxf, toPreviewHtml, transforms, FLAT, asPattern } from "../src/index.js";
import type { Pattern } from "../src/index.js";

const codes = (p: Pattern) => validate(p).issues.filter((i) => i.severity === "error").map((i) => i.code);

test("every template folds correctly with its defaults", () => {
  for (const t of TEMPLATES) {
    const r = validate(buildFromTemplate(t.id));
    assert.equal(r.ok, true, `${t.id}: ${r.issues.map((i) => i.message).join("; ")}`);
  }
});

test("every template folds correctly across random sizes and board thicknesses", () => {
  let seed = 1234;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const t of TEMPLATES) {
    for (let k = 0; k < 120; k++) {
      const params: Record<string, number> = { thickness: [0.2, 0.4, 0.6, 1.5][Math.floor(rnd() * 4)] };
      for (const s of t.params) {
        if (s.type === "enum" || ["tuck", "glue", "dust", "lidDepth"].includes(s.name)) continue;
        const lo = s.min ?? 0, hi = Math.min(s.max ?? 300, s.name === "sides" ? 12 : 300);
        const v = lo + rnd() * (hi - lo);
        params[s.name] = s.type === "integer" ? Math.round(v) : Math.round(v * 10) / 10;
      }
      const r = validate(buildFromTemplate(t.id, params));
      assert.equal(r.ok, true, `${t.id} ${JSON.stringify(params)}: ${r.issues.map((i) => i.message).join("; ")}`);
    }
  }
});

test("folded size matches the requested inside size", () => {
  const r = validate(buildFromTemplate("reverse-tuck-end", { length: 62, width: 41, height: 103, thickness: 0.5 }));
  const inside = [...r.measurements.pieces[0].inside].sort((a, b) => a - b);
  assert.deepEqual(inside, [41, 62, 103]);
  assert.equal(r.measurements.pieces[0].facesClosed, 6);
});

test("a tuck flap longer than the box is caught", () => {
  assert.ok(codes(buildFromTemplate("reverse-tuck-end", { tuck: 120 })).includes("TUCK_TOO_LONG"));
});

test("dust flaps that meet in the middle are caught", () => {
  assert.ok(codes(buildFromTemplate("reverse-tuck-end", { dust: 40 })).includes("OVERLAP_SAME_LAYER"));
});

test("a glue flap wider than the panel it sticks to is caught", () => {
  assert.ok(codes(buildFromTemplate("reverse-tuck-end", { glue: 55 })).includes("GLUE_OVERHANG"));
});

test("a tube whose fold angles do not add up to 360° does not close", () => {
  const p = buildFromTemplate("prism");
  p.panels.find((x) => x.id === "w0")!.angle = 55;
  const c = codes(p);
  assert.ok(c.includes("SEAM_GAP"));
  assert.ok(c.includes("LID_GAP"));
});

test("a flap folded at the wrong angle that hits a wall is a collision", () => {
  const p = buildFromTemplate("reverse-tuck-end", { tuck: 45 });
  p.panels.find((x) => x.id === "tuckTop")!.angle = 160; // swings back into the box instead of down the front
  assert.ok(codes(p).includes("COLLISION"));
});

test("panels that overlap on the flat sheet are caught", () => {
  const p = buildFromTemplate("tray");
  const f = p.panels.find((x) => x.id === "front")!;
  f.outline = f.outline.map(([x, y]) => [x - (x < 1 ? 30 : 0), y]) as typeof f.outline;
  assert.ok(codes(p).includes("FLAT_OVERLAP"));
});

test("a fold line that is not on the parent's edge is caught", () => {
  const p = buildFromTemplate("tray");
  const f = p.panels.find((x) => x.id === "back")!;
  f.hinge = { a: [0, 50], b: [100, 50] };
  assert.ok(codes(p).includes("HINGE_NOT_ON_PARENT"));
});

test("the sheet check knows each piece can go on its own sheet", () => {
  const r = validate(buildFromTemplate("telescope"), { sheet: "A3" });
  const i = r.issues.find((x) => x.code === "SHEET_TOO_SMALL");
  assert.equal(i?.severity, "warning");
});

test("bad parameters are refused with every reason", () => {
  assert.throws(() => buildFromTemplate("tray", { height: 2, colour: "red" }), /colour[\s\S]*height/);
});

test("the flat state lies in the sheet plane", () => {
  const p = buildFromTemplate("drawer");
  for (const [, m] of transforms(p, FLAT)) assert.deepEqual(m.t.map((v) => Math.abs(v) < 1e-9 ? 0 : v), [0, 0, 0]);
});

test("SVG and DXF exports contain cut and fold layers", () => {
  const p = buildFromTemplate("reverse-tuck-end");
  const svg = toSvg(p);
  assert.match(svg, /<g id="cut"/);
  assert.match(svg, /<g id="crease"/);
  assert.match(svg, /width="[\d.]+mm"/);
  assert.equal((svg.match(/<path d="M/g) ?? []).length >= 12, true);
  const laser = toSvg(p, { profile: "laser" });
  assert.match(laser, /stroke="#ff0000"/);
  assert.doesNotMatch(laser, /<text/);
  const dxf = toDxf(p);
  assert.match(dxf, /\nCUT\n/);
  assert.match(dxf, /\nCREASE\n/);
  assert.match(dxf, /EOF\n$/);
});

test("the outline of a one-piece box is a single closed cut", () => {
  const svg = toSvg(buildFromTemplate("straight-tuck-end"), { profile: "cricut" });
  const cut = svg.split('<g id="cut"')[1].split("</g>")[0];
  assert.equal((cut.match(/<path/g) ?? []).length, 1);
  assert.match(cut, /Z"/);
});

test("the preview page embeds the pattern and the viewer", () => {
  const p = buildFromTemplate("prism", { sides: 5 });
  const html = toPreviewHtml(p, validate(p));
  assert.match(html, /window.__FOLD__ = /);
  assert.match(html, /5-sided prism box/);
  assert.ok(html.length > 100_000);
  assert.doesNotMatch(html.split("window.__FOLD__")[1].split("</script>")[0], /<\/script/i);
});

test("a hand-written pattern can be checked", () => {
  // a cube net: a cross of six squares
  const s = 50;
  const sq = (x: number, y: number) => [[x, y], [x + s, y], [x + s, y + s], [x, y + s]] as [number, number][];
  const p = asPattern({
    name: "Cube",
    material: { thickness: 0.3 },
    panels: [
      { id: "bottom", role: "base", outline: sq(0, 0) },
      { id: "front", parent: "bottom", hinge: { a: [0, 0], b: [s, 0] }, angle: 90, outline: sq(0, -s) },
      { id: "back", parent: "bottom", hinge: { a: [0, s], b: [s, s] }, angle: 90, outline: sq(0, s) },
      { id: "left", parent: "bottom", hinge: { a: [0, 0], b: [0, s] }, angle: 90, outline: sq(-s, 0) },
      { id: "right", parent: "bottom", hinge: { a: [s, 0], b: [s, s] }, angle: 90, outline: sq(s, 0) },
      { id: "top", role: "lid", parent: "back", hinge: { a: [0, 2 * s], b: [s, 2 * s] }, angle: 90, outline: sq(0, 2 * s) },
    ],
    expect: { main: { bbox: [s, s, s], faces: 6 } },
  });
  const r = validate(p);
  // it folds into a cube, but with no glue and no tuck nothing holds the walls and the lid shut
  const other = r.issues.filter((i) => i.severity === "error" && !["WALL_NOT_HELD", "LID_NOT_HELD"].includes(i.code));
  assert.deepEqual(other, [], other.map((i) => i.message).join("; "));
  assert.deepEqual(r.issues.filter((i) => i.code === "WALL_NOT_HELD").map((i) => i.panels![0]).sort(), ["back", "front", "left", "right"]);
  p.panels.find((x) => x.id === "top")!.angle = 80;
  assert.ok(codes(p).includes("LID_GAP"));
});
