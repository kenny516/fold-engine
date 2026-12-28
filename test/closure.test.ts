import { test } from "node:test";
import assert from "node:assert/strict";
import { validate } from "../src/validate.ts";
import { designNet } from "../src/design.ts";
import { TEMPLATES, buildFromTemplate } from "../src/templates/index.ts";
import { trayNet, tuckNet, hexNet } from "./nets.ts";

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x));
const CLOSURE = new Set(["LID_NOT_HELD", "BASE_NOT_HELD", "WALL_NOT_HELD", "TUCK_NOT_ENGAGED", "FLAP_NOT_HELD", "TUCK_SHALLOW", "TUCK_NARROW", "LID_NOT_ON_BASE", "LID_SHALLOW", "LID_LOOSE"]);
const codes = (r: ReturnType<typeof validate>) => r.issues.filter((i) => CLOSURE.has(i.code)).map((i) => i.code);
const shut = (r: ReturnType<typeof validate>) => r.checks.find((c) => c.name === "Stays shut once closed")!;

test("every template stays shut with its default sizes", () => {
  for (const t of TEMPLATES) {
    const r = validate(buildFromTemplate(t.id));
    assert.ok(r.ok, `${t.id}: ${r.summary}`);
    assert.deepEqual(codes(r), [], `${t.id}: ${JSON.stringify(r.issues)}`);
    assert.ok(shut(r).passed, t.id);
  }
});

test("templates stay shut across sizes and boards", () => {
  const sizes = [{ length: 20, width: 15, height: 25 }, { length: 300, width: 200, height: 80 }, { length: 60, width: 60, height: 60, thickness: 1.5 }];
  for (const t of TEMPLATES) {
    if (t.id === "prism" || t.id === "display") continue;
    for (const s of sizes) {
      const r = validate(buildFromTemplate(t.id, s));
      assert.deepEqual(codes(r), [], `${t.id} ${JSON.stringify(s)}: ${JSON.stringify(r.issues.filter((i) => CLOSURE.has(i.code)))}`);
    }
  }
  for (let n = 3; n <= 12; n++) {
    const r = validate(buildFromTemplate("prism", { sides: n }));
    assert.deepEqual(codes(r), [], `prism ${n}: ${JSON.stringify(r.issues)}`);
  }
});

test("the check says what holds each lid", () => {
  const d = shut(validate(buildFromTemplate("reverse-tuck-end"))).detail;
  assert.match(d, /Top lid: top tuck flap \d+ mm inside Front/);
  assert.match(d, /Bottom lid: bottom tuck flap \d+ mm inside Back/);
  assert.match(shut(validate(buildFromTemplate("telescope"))).detail, /Lid goes \d+ mm over the base/);
});

test("hand-written nets stay shut", () => {
  for (const net of [trayNet, tuckNet, hexNet]) {
    const d = designNet(net);
    assert.ok(d.ok, d.text);
    assert.deepEqual(codes(d.report!), [], `${net.name}: ${d.text}`);
  }
});

test("a lid with no tuck flap is reported", () => {
  const net = clone(tuckNet);
  net.panels = net.panels.filter((p) => p.id !== "ttuck");
  net.steps[3].folds = ["dRt", "dLt", "top"];
  const r = designNet(net).report!;
  assert.ok(codes(r).includes("LID_NOT_HELD"), JSON.stringify(r.issues));
  const i = r.issues.find((x) => x.code === "LID_NOT_HELD")!;
  assert.deepEqual(i.panels, ["top"]);
  assert.match(i.fix!, /tuck flap/);
  // the dust flaps under it are loose only because the lid is: they are not reported on their own
  assert.ok(!codes(r).includes("FLAP_NOT_HELD"));
  assert.equal(r.ok, false);
});

test("a tuck flap that misses the wall is reported", () => {
  const net = clone(tuckNet);
  const t = net.panels.find((p) => p.id === "ttuck")!;
  (t as any).layer = 0; // same layer as the front: it cannot slide behind it
  let r = designNet(net).report!;
  assert.ok(codes(r).includes("TUCK_NOT_ENGAGED") || r.issues.some((i) => i.code === "OVERLAP_SAME_LAYER"), JSON.stringify(r.issues));
  // a tuck folded the wrong way points out of the box
  (t as any).layer = 1; (t as any).fold = -90;
  r = designNet(net).report!;
  assert.ok(codes(r).includes("TUCK_NOT_ENGAGED"), JSON.stringify(r.issues));
});

test("a bottom held by nothing, and a glued bottom", () => {
  const net = clone(tuckNet);
  net.panels = net.panels.filter((p) => p.id !== "btuck");
  (net.panels.find((p) => p.id === "bottom") as any).role = "base";
  net.steps[2].folds = ["dRb", "dLb", "bottom"];
  let r = designNet(net).report!;
  assert.ok(codes(r).includes("BASE_NOT_HELD"), JSON.stringify(r.issues));
  // glue a flap of the bottom to the inside of the back: held
  net.panels.push({ id: "bglue", label: "Bottom glue flap", role: "glue", on: "bottom", edge: "bottom", height: 14, inset: 0.6, taper: 2, glueTo: "back", layer: 1 } as any);
  net.steps[2].folds.push("bglue");
  r = designNet(net).report!;
  assert.deepEqual(codes(r), [], JSON.stringify(r.issues));
  assert.match(shut(r).detail, /Bottom lid: glued/);
});

test("tray walls with no glued corners fall open", () => {
  const net = clone(trayNet);
  net.panels = net.panels.filter((p) => !["lf", "lb", "rf", "rb"].includes(p.id));
  net.steps = [{ say: "Raise the walls", folds: ["front", "back", "left", "right"] }];
  const r = designNet(net).report!;
  assert.equal(r.issues.filter((i) => i.code === "WALL_NOT_HELD").length, 4, JSON.stringify(r.issues));
});

test("a tube that is not glued is reported, not its lids", () => {
  const net = clone(tuckNet);
  net.panels = net.panels.filter((p) => p.id !== "glue");
  net.steps[0] = { say: "Nothing to glue", folds: [] } as any;
  net.steps = net.steps.filter((s) => s.folds.length);
  const r = designNet(net).report!;
  assert.ok(codes(r).includes("WALL_NOT_HELD"), JSON.stringify(r.issues));
});

test("a short or narrow tuck is a warning", () => {
  let r = validate(buildFromTemplate("reverse-tuck-end", { tuck: 7.5 }));
  assert.ok(codes(r).includes("TUCK_SHALLOW"), JSON.stringify(r.issues));
  const net = clone(tuckNet);
  const t = net.panels.find((p) => p.id === "ttuck")!;
  (t as any).inset = 18; // 24 mm wide on a 60 mm front
  r = designNet(net).report!;
  assert.ok(codes(r).includes("TUCK_NARROW"), JSON.stringify(r.issues));
});

test("a telescope lid that is too shallow or too loose", () => {
  let r = validate(buildFromTemplate("telescope", { height: 80, lidDepth: 6 }));
  assert.ok(codes(r).includes("LID_SHALLOW"), JSON.stringify(r.issues));
  r = validate(buildFromTemplate("telescope", { clearance: 3 }));
  assert.ok(codes(r).includes("LID_LOOSE"), JSON.stringify(r.issues));
});
