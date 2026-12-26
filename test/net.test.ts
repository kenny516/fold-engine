import { test } from "node:test";
import assert from "node:assert/strict";
import { compileNet } from "../src/net.ts";
import { designNet } from "../src/design.ts";
import { stepGuide, stepGuideText } from "../src/instructions.ts";
import { TEMPLATES, buildFromTemplate } from "../src/templates/index.ts";
import { trayNet, tuckNet } from "./nets.ts";

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x));

test("hand-written nets fold correctly", () => {
  for (const net of [trayNet, tuckNet]) {
    const d = designNet(net);
    assert.ok(d.ok, d.text);
    assert.equal(d.pattern!.template, "free");
    assert.deepEqual(d.edges!.issues, []);
  }
  const tuck = designNet(tuckNet);
  assert.deepEqual(tuck.edges!.open, [], "a closed box has no open edges");
  const tray = designNet(trayNet);
  assert.deepEqual(tray.edges!.open.sort(), ["back.top", "front.bottom", "left.left", "right.right"], "the tray is open at the top of its four walls");
});

test("edges are named as drawn on the sheet", () => {
  const r = compileNet(tuckNet);
  assert.deepEqual(r.edges.front, ["bottom (e0)", "right (e1)", "top (e2)", "left (e3)"]);
  // the right side hangs off the front's right edge: its fold line is its left edge
  assert.match(r.edges.right[0], /^left/);
  const front = r.pattern!.panels.find((p) => p.id === "front")!;
  const right = r.pattern!.panels.find((p) => p.id === "right")!;
  const fx = Math.max(...front.outline.map((q) => q[0]));
  assert.ok(right.hinge!.a[0] === fx && right.hinge!.b[0] === fx, "the right side folds along the front's right edge");
});

test("net mistakes come back as fixes in the net's own terms", () => {
  const bad = clone(tuckNet) as any;
  bad.panels[1].edge = "middle";
  bad.panels.push({ id: "x", on: "nowhere", edge: "top", height: 10 });
  bad.panels.push({ id: "y", on: "front", edge: "top", at: 30, width: 50, height: 10 });
  const d = designNet(bad);
  assert.equal(d.ok, false);
  assert.match(d.text, /CANNOT BE BUILT/);
  assert.match(d.text, /"front" has no edge "middle"\. Its edges are bottom \(e0\), right \(e1\), top \(e2\), left \(e3\)/);
  assert.match(d.text, /folds from unknown panel "nowhere"/);
  assert.match(d.text, /50 mm wide starting 30 mm along front\.top, but that edge is only 60 mm long/);
});

test("a wrong size is caught, with the edges that miss each other", () => {
  const net = clone(tuckNet) as any;
  net.panels.find((p: any) => p.id === "back").height = 58;
  const d = designNet(net);
  assert.equal(d.ok, false);
  const codes = d.report!.issues.map((i) => i.code);
  assert.ok(codes.includes("SEAM_GAP"));
  assert.ok(codes.includes("EDGES_ALMOST_MEET"));
  assert.match(d.text, /left\.right and front\.left end up side by side 2\.0 mm apart/);
});

test("shapes: points, polygons, rounding, mirrored edges", () => {
  const r0 = compileNet({ name: "x", panels: [{ id: "a", width: 40, height: 40 }, { id: "tri", on: "a", edge: "top", points: [[0, 0], [40, 0], [20, 25]] }, { id: "hex", on: "a", edge: "bottom", sides: 6 }] });
  assert.deepEqual(r0.errors, []);
  const a = r0.pattern!.panels.find((p) => p.id === "a")!;
  const top = Math.max(...a.outline.map((q) => q[1])), bottom = Math.min(...a.outline.map((q) => q[1]));
  const tri = r0.pattern!.panels.find((p) => p.id === "tri")!;
  assert.equal(tri.outline.length, 3);
  assert.ok(tri.outline.some((q) => Math.abs(q[1] - (top + 25)) < 1e-6), "the triangle points up the sheet from the top edge");
  const hex = r0.pattern!.panels.find((p) => p.id === "hex")!;
  assert.equal(hex.outline.length, 6);
  assert.ok(Math.abs(Math.min(...hex.outline.map((q) => q[1])) - (bottom - 69.282)) < 0.01, "the hexagon hangs below the bottom edge");
});

test("steps: given ones are kept, missing panels are added, none means a guessed order", () => {
  const net = clone(trayNet) as any;
  net.steps = [{ say: "Fold the corner flaps in", folds: ["lf", "lb", "rf", "rb"] }];
  const r = compileNet(net);
  assert.equal(r.pattern!.steps.length, 2);
  assert.match(r.warnings.join(" "), /No step folds front, back, left, right/);
  delete net.steps;
  const r2 = compileNet(net);
  assert.deepEqual(r2.pattern!.steps.map((s) => s.label), ["Fold the glue flaps", "Fold Front, Back, Left and Right"]);
});

test("every template has a step-by-step guide with something to do at each step", () => {
  for (const t of TEMPLATES) {
    const p = buildFromTemplate(t.id, {});
    const g = stepGuide(p);
    assert.equal(g.length, p.steps.length);
    for (const s of g) assert.ok(s.actions.length || s.pieces.length || /stand|slide|put/i.test(s.title), `${t.id} step ${s.n} "${s.title}" says nothing`);
    for (const s of g) for (const id of s.moving) assert.ok(p.panels.some((x) => x.id === id));
  }
  const text = stepGuideText(buildFromTemplate("tray", {}));
  assert.match(text, /Fold the four corner glue flaps in to a right angle/);
  assert.match(text, /Glue the four corner glue flaps to the inside of the front and the back/);
});

test("tuck flaps are shown going inside the right wall, and every fold gets an arrow", async () => {
  const { stepCues } = await import("../src/cues.ts");
  const label = (p: ReturnType<typeof buildFromTemplate>, id: string) => p.panels.find((x) => x.id === id)!.label;
  const rt = buildFromTemplate("reverse-tuck-end", {});
  const cues = stepCues(rt);
  const closeTop = cues[rt.steps.findIndex((s) => s.label === "Close the top")];
  assert.deepEqual(closeTop.tucks.filter((t) => label(rt, t.panel) === "Top tuck flap").map((t) => label(rt, t.into)), ["Front"]);
  assert.deepEqual(closeTop.xray.map((id) => label(rt, id)), ["Top tuck flap"]);
  assert.deepEqual(closeTop.covers.map((c) => label(rt, c.over)).sort(), ["Top dust flap (left)", "Top dust flap (right)"]);
  const closeBottom = cues[rt.steps.findIndex((s) => s.label === "Close the bottom")];
  assert.deepEqual(closeBottom.tucks.map((t) => label(rt, t.into)), ["Back"]);
  for (const t of TEMPLATES) {
    const p = buildFromTemplate(t.id, {});
    for (const c of stepCues(p)) {
      const folds = p.panels.filter((x) => (x.step ?? 1) === c.n && x.parent && x.angle);
      if (folds.length) assert.ok(c.arrows.length, `${t.id} step ${c.n} has folds but no arrow`);
      for (const a of c.arrows) assert.ok(a.path.length > 2 && a.path.every((q) => q.every(Number.isFinite)));
    }
  }
  const text = stepGuideText(rt);
  assert.match(text, /Fold the top lid in to a right angle, over the two top dust flaps\./);
  assert.match(text, /Slide the top tuck flap inside the front, so the front stays on the outside\./);
  assert.match(text, /Slide the bottom tuck flap inside the back, so the back stays on the outside\./);
  assert.match(stepGuideText(buildFromTemplate("drawer", {})), /Slide the sleeve over the tray\./);
});
