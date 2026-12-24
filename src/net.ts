/**
 * Free patterns ("nets"): a box the AI designs itself, described panel by panel the way you would
 * draw it by hand ("a 40 mm flap on the top edge of the lid"). The net is turned into a Pattern with
 * exact coordinates, then folded and checked like any template.
 */
import { Vec2, add2, sub2, scale2, norm2, dist2, dot2, cross2 } from "./geometry/vec.js";
import { signedArea, isSimple } from "./geometry/polygon.js";
import { fillet } from "./templates/build.js";
import { PATTERN_FORMAT } from "./pattern.js";
import type { Pattern, Panel, PanelRole, Seam, GlueJoint, Piece, Step, PieceExpectation, Material } from "./pattern.js";

export const NET_FORMAT = "fold-engine/net@1";

export interface NetPanel {
  id: string;
  label?: string;
  role?: PanelRole;
  /** Panel this one folds from. Leave out for the first panel of each piece (it stays flat on the table). */
  on?: string;
  /**
   * Edge of the parent it folds along, named as it lies on the flat sheet: top, bottom, left, right
   * (y points up the sheet), or e0, e1, ... counter-clockwise from the parent's own fold line.
   */
  edge?: string;
  /** Where the fold line starts, in mm from the start of that edge (default 0). An edge starts at its end nearest the left of the sheet (vertical edges: nearest the bottom). */
  at?: number;
  /** Size along the fold line, mm. Default: the rest of the edge. For a first panel, its width. */
  width?: number;
  /** Size away from the fold line, mm (for a first panel, its height on the sheet). */
  height?: number;
  /** Shorten the fold line at both ends / at the start / at the end, mm (another way to give `at` and `width`). */
  inset?: number;
  insetStart?: number;
  insetEnd?: number;
  /** Pull the far edge in at both ends / at the start / at the end, mm (makes a trapezoid; negative widens). */
  taper?: number;
  taperStart?: number;
  taperEnd?: number;
  /** Round the two far corners, mm. */
  round?: number;
  /** Regular polygon with this many sides, one of them on the fold line (prism ends, hexagonal lids). */
  sides?: number;
  /** Any shape. x runs along the fold line from its start, y away from the parent: the fold line is [0, 0] to [width, 0] and every other point has y > 0. A first panel's points are sheet coordinates. */
  points?: Vec2[];
  /** Fold angle in degrees. 90 = a right angle, 180 = flat against its parent; positive folds up off the table (the printed side stays outside). Default 90. */
  fold?: number;
  /** For glue flaps: the panel it is glued to. */
  glueTo?: string;
  /** Stacking where panels lie on top of each other: 0 = outside, 1 = just inside... Glue flaps default to 1. */
  layer?: number;
  /** First panel of a piece only: the piece it starts (default "main"). */
  piece?: string;
}

export interface NetStep {
  /** One short sentence for the person folding, e.g. "Fold the four walls up". */
  say: string;
  /** Panels that fold during this step. */
  folds: string[];
}

export interface NetPiece {
  id: string;
  label?: string;
  /** Folded size between panel mid-planes, mm, in any order. */
  size?: [number, number, number];
  /** How many sides of the folded bounding box must be fully closed (6 = closed box, 5 = open tray). */
  closedSides?: number;
}

export interface Net {
  format?: typeof NET_FORMAT;
  name: string;
  thickness?: number;
  finish?: Material["finish"];
  panels: NetPanel[];
  steps?: NetStep[];
  /** Pairs of free edges that must meet once folded, as "panel.edge", e.g. ["back.right", "front.left"]. */
  seams?: ([string, string] | { a: string; b: string; label?: string })[];
  /** Shorthand for a single piece. */
  size?: [number, number, number];
  closedSides?: number;
  pieces?: NetPiece[];
  /** Panel to show facing the viewer in previews. */
  front?: string;
  notes?: string[];
}

export interface NetResult {
  pattern?: Pattern;
  errors: string[];
  warnings: string[];
  /** Named edges of every panel, for error messages and for the AI to refer to. */
  edges: Record<string, string[]>;
  /** Name of the panel edge that contains the sheet segment a-b ("front.top"), for reports. */
  nameEdge: (panel: string, a: Vec2, b: Vec2) => string;
}

interface Built {
  net: NetPanel;
  index: number;
  outline: Vec2[];
  /** Polygon before rounding, counter-clockwise, edge 0 = fold line. Its edges carry the names. */
  base: Vec2[];
  /** Sheet-direction names (top, bottom, left, right) -> edge index. */
  alias: Map<string, number>;
}

const ROLES: PanelRole[] = ["wall", "base", "lid", "tuck", "dust", "glue", "flap", "header"];
const DIRS: [string, Vec2][] = [["top", [0, 1]], ["bottom", [0, -1]], ["left", [-1, 0]], ["right", [1, 0]]];

/** Give edges sheet-direction names when exactly one edge faces that way (within 30°). */
function directionNames(poly: Vec2[]): Map<string, number> {
  const m = new Map<string, number>();
  const normals = poly.map((a, k) => { const b = poly[(k + 1) % poly.length]; const d = norm2(sub2(b, a)); return [d[1], -d[0]] as Vec2; });
  for (const [name, v] of DIRS) {
    const hits = normals.map((n, k) => [dot2(n, v), k] as const).filter(([c]) => c > 0.866);
    if (hits.length === 1) m.set(name, hits[0][1]);
  }
  return m;
}

export function edgeNames(b: { base: Vec2[]; alias: Map<string, number> }): string[] {
  const back = new Map([...b.alias].map(([n, k]) => [k, n]));
  return b.base.map((_, k) => (back.has(k) ? `${back.get(k)} (e${k})` : `e${k}`));
}
const r3 = (x: number) => Math.round(x * 1000) / 1000;
const fmt = (x: number) => String(Math.round(x * 10) / 10);
const isNum = (x: unknown): x is number => typeof x === "number" && Number.isFinite(x);

export function isNet(x: unknown): boolean {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, any>;
  if (o.format === NET_FORMAT) return true;
  return Array.isArray(o.panels) && o.panels.length > 0 && o.panels.every((p: any) => p && typeof p === "object" && !Array.isArray(p.outline));
}

/** Turn a net into a Pattern. Errors explain what to change in the net itself. */
export function compileNet(input: unknown): NetResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const edges: Record<string, string[]> = {};
  const built = new Map<string, Built>();
  const nameEdge = (panel: string, a: Vec2, b: Vec2): string => {
    const bt = built.get(panel);
    if (!bt) return panel;
    const mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const names = edgeNames(bt);
    let best = 0, bestD = Infinity;
    bt.base.forEach((p, k) => {
      const q = bt.base[(k + 1) % bt.base.length];
      const d = distPointSeg(mid, p, q);
      if (d < bestD) { bestD = d; best = k; }
    });
    const n = names[best];
    return `${panel}.${n.includes(" ") ? n.split(" ")[0] : n}`;
  };
  const fail = (): NetResult => ({ errors, warnings, edges, nameEdge });
  if (!input || typeof input !== "object") { errors.push("The net must be a JSON object with `name` and `panels`."); return fail(); }
  const net = input as Net;
  if (!Array.isArray(net.panels) || !net.panels.length) { errors.push("The net needs a non-empty `panels` array."); return fail(); }
  const thickness = net.thickness ?? 0.4;
  if (!isNum(thickness) || thickness <= 0 || thickness > 5) errors.push("`thickness` must be a board thickness in mm, between 0.1 and 5.");
  const finish = net.finish ?? "kraft";
  if (!["kraft", "white", "black"].includes(finish)) errors.push('`finish` must be "kraft", "white" or "black".');

  const where = (np: NetPanel, i: number) => `panels[${i}]${np?.id ? ` ("${np.id}")` : ""}`;
  const byId = new Map<string, { np: NetPanel; i: number }>();
  net.panels.forEach((np, i) => {
    if (!np || typeof np !== "object") { errors.push(`panels[${i}] must be an object.`); return; }
    if (typeof np.id !== "string" || !np.id.trim()) { errors.push(`panels[${i}] needs an \`id\` (a short name like "front").`); return; }
    if (/[.\s]/.test(np.id)) errors.push(`${where(np, i)}: ids cannot contain dots or spaces (dots separate panel and edge in seams, e.g. "front.left").`);
    if (byId.has(np.id)) errors.push(`${where(np, i)}: another panel is already called "${np.id}".`);
    byId.set(np.id, { np, i });
    if (np.role !== undefined && !ROLES.includes(np.role)) errors.push(`${where(np, i)}: role must be one of ${ROLES.join(", ")}.`);
    if (np.on === np.id) errors.push(`${where(np, i)}: a panel cannot fold from itself.`);
    for (const k of ["at", "width", "height", "inset", "insetStart", "insetEnd", "taper", "taperStart", "taperEnd", "round", "fold", "layer"] as const) {
      if (np[k] !== undefined && !isNum(np[k])) errors.push(`${where(np, i)}: \`${k}\` must be a number.`);
    }
    if (isNum(np.fold) && Math.abs(np.fold) > 180) errors.push(`${where(np, i)}: fold is ${np.fold}°; a fold is between -180° and 180°.`);
    if (np.on === undefined && (np.fold !== undefined || np.edge !== undefined)) warnings.push(`${where(np, i)} has no \`on\`, so it is the first panel of its piece and lies flat: its \`edge\` and \`fold\` are ignored.`);
  });
  if (errors.length) return fail();

  // build in dependency order (keeps going after an error so that every problem is listed at once)
  const visiting = new Set<string>();
  const build = (id: string): Built | undefined => {
    if (built.has(id)) return built.get(id);
    const { np, i } = byId.get(id)!;
    if (visiting.has(id)) { errors.push(`${where(np, i)}: the "on" chain loops back to itself.`); return undefined; }
    visiting.add(id);
    let res: Built | undefined;
    if (np.on === undefined) res = buildRoot(np, i);
    else if (!byId.has(np.on)) errors.push(`${where(np, i)}: folds from unknown panel "${np.on}". Panels: ${[...byId.keys()].join(", ")}.`);
    else {
      const parent = build(np.on);
      if (parent) res = buildChild(np, i, parent);
    }
    visiting.delete(id);
    if (res) { built.set(id, res); edges[id] = edgeNames(res); }
    return res;
  };

  /** Outline in the panel's own frame (x along the fold line from its start, y away from the parent), fold line first. */
  const shapeFrom = (np: NetPanel, i: number, at: number, w: number, isRoot: boolean): Vec2[] | undefined => {
    if (np.points) {
      if (!Array.isArray(np.points) || np.points.length < 3 || !np.points.every((q) => Array.isArray(q) && q.length === 2 && isNum(q[0]) && isNum(q[1]))) {
        errors.push(`${where(np, i)}: \`points\` must be a list of at least 3 [x, y] points in mm.`); return undefined;
      }
      let pts = np.points.map((q) => [q[0], q[1]] as Vec2);
      if (!isRoot) {
        const n = pts.length;
        const k = pts.findIndex((q) => Math.hypot(q[0], q[1]) < 0.01);
        if (k < 0) { errors.push(`${where(np, i)}: \`points\` must include [0, 0], the start of the fold line.`); return undefined; }
        const next = pts[(k + 1) % n], prev = pts[(k - 1 + n) % n];
        const onAxis = (q: Vec2) => Math.abs(q[1]) < 0.01 && q[0] > 0;
        if (!onAxis(next) && !onAxis(prev)) { errors.push(`${where(np, i)}: in \`points\`, the fold line runs from [0, 0] to [width, 0], so a neighbour of [0, 0] must be [width, 0]. The panel grows toward +y.`); return undefined; }
        if (!onAxis(next)) pts = pts.reverse();
        const k2 = pts.findIndex((q) => Math.hypot(q[0], q[1]) < 0.01);
        pts = [...pts.slice(k2), ...pts.slice(0, k2)];
        const pw = pts[1][0];
        if (np.width !== undefined && Math.abs(pw - w) > 0.05) warnings.push(`${where(np, i)}: \`width\` is ${fmt(w)} mm but \`points\` gives a fold line of ${fmt(pw)} mm; using the points.`);
        if (pts.some((q) => q[1] < -0.01)) { errors.push(`${where(np, i)}: some points have y < 0, so the panel would reach back over its parent. Points grow toward +y, away from the fold.`); return undefined; }
        pts = pts.map((q) => [q[0] + at, q[1]] as Vec2);
      }
      if (!isSimple(pts)) { errors.push(`${where(np, i)}: the outline in \`points\` crosses itself. List the points in order around the panel.`); return undefined; }
      return pts;
    }
    if (np.sides !== undefined) {
      if (!Number.isInteger(np.sides) || np.sides < 3 || np.sides > 24) { errors.push(`${where(np, i)}: \`sides\` must be a whole number from 3 to 24.`); return undefined; }
      const n = np.sides;
      const R = w / (2 * Math.sin(Math.PI / n));
      const apo = w / (2 * Math.tan(Math.PI / n));
      const C: Vec2 = [at + w / 2, apo];
      const out: Vec2[] = [];
      for (let j = 0; j < n; j++) {
        const phi = -Math.PI / 2 - Math.PI / n + (j * 2 * Math.PI) / n;
        out.push([C[0] + R * Math.cos(phi), C[1] + R * Math.sin(phi)]);
      }
      return out;
    }
    if (!isNum(np.height) || np.height <= 0) {
      errors.push(`${where(np, i)}: give its \`height\` (mm, away from the fold line), or a shape with \`sides\` or \`points\`.`); return undefined;
    }
    const h = np.height;
    const ts = np.taperStart ?? np.taper ?? 0, te = np.taperEnd ?? np.taper ?? 0;
    if (ts + te >= w - 0.5) { errors.push(`${where(np, i)}: the tapers (${fmt(ts)} + ${fmt(te)} mm) leave no far edge on a ${fmt(w)} mm wide panel. Use smaller tapers, or \`points\` for a triangle.`); return undefined; }
    return [[at, 0], [at + w, 0], [at + w - te, h], [at + ts, h]];
  };

  /** Round the two far corners of a 4-sided panel. */
  const rounded = (np: NetPanel, i: number, base: Vec2[], far: number[]): Vec2[] => {
    if (!np.round) return base;
    if (base.length !== 4 || np.points || np.sides) { warnings.push(`${where(np, i)}: \`round\` only works on 4-sided panels; ignored.`); return base; }
    return fillet(base, far, np.round);
  };

  function buildRoot(np: NetPanel, i: number): Built | undefined {
    const w = np.width;
    if (!np.points && (!isNum(w) || w <= 0)) { errors.push(`${where(np, i)} is a first panel: give its \`width\` and \`height\` in mm (or \`points\`).`); return undefined; }
    let base = shapeFrom(np, i, 0, w ?? 0, true);
    if (!base) return undefined;
    if (signedArea(base) < 0) base = [...base].reverse();
    base = base.map((q) => [r3(q[0]), r3(q[1])] as Vec2);
    return { net: np, index: i, outline: rounded(np, i, base, [2, 3]), base, alias: directionNames(base) };
  }

  function buildChild(np: NetPanel, i: number, parent: Built): Built | undefined {
    const pname = parent.net.id;
    const edgeName = np.edge;
    const list = edgeNames(parent).join(", ");
    if (typeof edgeName !== "string") { errors.push(`${where(np, i)}: say which \`edge\` of "${pname}" it folds along: ${list}.`); return undefined; }
    const seg = edgeSegment(parent, edgeName);
    if (!seg) { errors.push(`${where(np, i)}: "${pname}" has no edge "${edgeName}". Its edges are ${list}.`); return undefined; }
    // parent edge, its outward normal, and its start (the end nearest the left of the sheet, or the bottom)
    const [P, Q] = seg;
    const d = sub2(Q, P);
    const n = norm2([d[1], -d[0]]);
    const startAtP = Math.abs(P[0] - Q[0]) > 0.01 ? P[0] < Q[0] : P[1] < Q[1];
    const S = startAtP ? P : Q, E = startAtP ? Q : P;
    const u = norm2(sub2(E, S));
    const L = dist2(S, E);
    const at = np.at ?? np.insetStart ?? np.inset ?? 0;
    const w = np.width ?? (L - at - (np.insetEnd ?? np.inset ?? 0));
    if (at < -0.01) { errors.push(`${where(np, i)}: \`at\` cannot be negative.`); return undefined; }
    if (w <= 0.5) { errors.push(`${where(np, i)}: no room left on edge ${pname}.${edgeName} (${fmt(L)} mm long) after the insets.`); return undefined; }
    if (at + w > L + 0.05) { errors.push(`${where(np, i)}: it is ${fmt(w)} mm wide starting ${fmt(at)} mm along ${pname}.${edgeName}, but that edge is only ${fmt(L)} mm long. A fold line cannot be longer than the edge it sits on.`); return undefined; }
    const local = shapeFrom(np, i, at, w, false);
    if (!local) return undefined;
    const toWorld = (q: Vec2): Vec2 => { const v = add2(S, add2(scale2(u, q[0]), scale2(n, q[1]))); return [r3(v[0]), r3(v[1])]; };
    let base = local.map(toWorld);
    // keep counter-clockwise order with the fold line as edge 0 (a mirrored frame reverses the order)
    if (signedArea(base) < 0) base = [base[1], base[0], ...base.slice(2).reverse()];
    return { net: np, index: i, outline: rounded(np, i, base, [2, 3]), base, alias: directionNames(base) };
  }

  for (const id of byId.keys()) build(id);
  if (errors.length) return fail();

  // pieces
  const roots = [...built.values()].filter((b) => b.net.on === undefined);
  const pieceOf = (b: Built): string => {
    let cur = b;
    while (cur.net.on !== undefined) cur = built.get(cur.net.on)!;
    return cur.net.piece ?? "main";
  };
  const pieceIds = [...new Set(roots.map((r) => r.net.piece ?? "main"))];
  for (const pid of pieceIds) {
    const rs = roots.filter((r) => (r.net.piece ?? "main") === pid);
    if (rs.length > 1) errors.push(`Piece "${pid}" has ${rs.length} panels with no \`on\` (${rs.map((r) => r.net.id).join(", ")}). Each piece of board starts from exactly one panel; give the others an \`on\`, or a different \`piece\`.`);
  }
  for (const pc of net.pieces ?? []) if (!pieceIds.includes(pc.id)) errors.push(`pieces: "${pc.id}" has no first panel. Set \`piece: "${pc.id}"\` on the panel it starts from.`);
  if (errors.length) return fail();

  // lay the pieces side by side on the sheet, 10 mm apart
  let cursor = 0;
  for (const pid of pieceIds) {
    const members = [...built.values()].filter((b) => pieceOf(b) === pid);
    const xs = members.flatMap((b) => b.outline.map((q) => q[0]));
    const ys = members.flatMap((b) => b.outline.map((q) => q[1]));
    const dx = cursor - Math.min(...xs), dy = -Math.min(...ys);
    for (const b of members) {
      b.outline = b.outline.map((q) => [r3(q[0] + dx), r3(q[1] + dy)] as Vec2);
      b.base = b.base.map((q) => [r3(q[0] + dx), r3(q[1] + dy)] as Vec2);
    }
    cursor += Math.max(...xs) - Math.min(...xs) + 10;
  }

  // steps
  const stepOf = new Map<string, number>();
  const steps: Step[] = [];
  const children = [...built.values()].filter((b) => b.net.on !== undefined);
  if (net.steps?.length) {
    net.steps.forEach((s, k) => {
      if (!s || typeof s.say !== "string" || !Array.isArray(s.folds)) { errors.push(`steps[${k}] needs \`say\` (a sentence) and \`folds\` (panel ids).`); return; }
      steps.push({ n: steps.length + 1, label: s.say.trim() || `Step ${k + 1}` });
      for (const id of s.folds) {
        const b = built.get(id);
        if (!b) { errors.push(`steps[${k}] folds unknown panel "${id}".`); continue; }
        if (b.net.on === undefined) { warnings.push(`steps[${k}]: "${id}" is a first panel and does not fold; left out.`); continue; }
        if (stepOf.has(id)) warnings.push(`steps[${k}]: "${id}" already folds in step ${stepOf.get(id)}; kept there.`);
        else stepOf.set(id, steps.length);
      }
    });
    const missing = children.filter((b) => !stepOf.has(b.net.id));
    if (missing.length) {
      steps.push({ n: steps.length + 1, label: "Fold the remaining panels" });
      for (const b of missing) stepOf.set(b.net.id, steps.length);
      warnings.push(`No step folds ${missing.map((b) => b.net.id).join(", ")}; they were put in a last step. List every folding panel in \`steps\` so the step-by-step guide reads well.`);
    }
  } else if (children.length) {
    // default order: glue flaps first, then outward from the base, one ring at a time
    const depth = (b: Built): number => (b.net.on === undefined ? 0 : 1 + depth(built.get(b.net.on)!));
    const glue = children.filter((b) => b.net.glueTo);
    if (glue.length) {
      steps.push({ n: 1, label: glue.length > 1 ? "Fold the glue flaps" : "Fold the glue flap" });
      for (const b of glue) stepOf.set(b.net.id, 1);
    }
    const rest = children.filter((b) => !stepOf.has(b.net.id));
    const levels = [...new Set(rest.map(depth))].sort((a, b) => a - b);
    for (const lv of levels) {
      const these = rest.filter((b) => depth(b) === lv);
      steps.push({ n: steps.length + 1, label: `Fold ${listNames(these.map((b) => labelOf(b.net)))}` });
      for (const b of these) stepOf.set(b.net.id, steps.length);
    }
    warnings.push("No `steps` given, so the assembly order was guessed (glue flaps first, then outward from the first panel). Add `steps` with one short sentence each for a clear step-by-step guide.");
  }
  if (errors.length) return fail();

  // panels, in assembly order (first panels, then by step and by their place in the step's list)
  const order = new Map<string, number>();
  (net.steps ?? []).forEach((s) => (s?.folds ?? []).forEach((id, k) => { if (!order.has(id)) order.set(id, k); }));
  const rank = (b: Built) => [b.net.on === undefined ? 0 : stepOf.get(b.net.id) ?? 999, order.get(b.net.id) ?? b.index, b.index];
  const panels: Panel[] = [...built.values()].sort((a, b) => {
    const ra = rank(a), rb = rank(b);
    return ra[0] - rb[0] || ra[1] - rb[1] || ra[2] - rb[2];
  }).map((b) => {
    const np = b.net;
    const role: PanelRole = np.role ?? (np.glueTo ? "glue" : "wall");
    const panel: Panel = { id: np.id, label: labelOf(np), role, piece: pieceOf(b), outline: b.outline };
    if (np.on !== undefined) {
      // the hinge is this panel's own first edge, which lies on the parent's edge
      panel.parent = np.on;
      panel.hinge = { a: b.base[0], b: b.base[1] };
      panel.angle = np.fold ?? 90;
      panel.step = stepOf.get(np.id) ?? 1;
    }
    const layer = np.layer ?? (role === "glue" ? 1 : undefined);
    if (layer !== undefined) panel.layer = layer;
    return panel;
  });

  // glue
  const glue: GlueJoint[] = [];
  for (const b of built.values()) {
    const g = b.net.glueTo;
    if (g === undefined) continue;
    if (!built.has(g)) errors.push(`${where(b.net, b.index)}: glued to unknown panel "${g}".`);
    else if (g === b.net.id) errors.push(`${where(b.net, b.index)}: a flap cannot be glued to itself.`);
    else glue.push({ flap: b.net.id, target: g });
  }

  // seams
  const seams: Seam[] = [];
  (net.seams ?? []).forEach((s, k) => {
    const pair = Array.isArray(s) ? { a: s[0], b: s[1], label: undefined } : s;
    const refs = [pair?.a, pair?.b].map((ref) => {
      if (typeof ref !== "string" || !ref.includes(".")) { errors.push(`seams[${k}]: write each edge as "panel.edge", e.g. "back.right".`); return undefined; }
      const [pid, ename] = ref.split(".");
      const b = built.get(pid);
      if (!b) { errors.push(`seams[${k}]: unknown panel "${pid}".`); return undefined; }
      const seg = edgeSegment(b, ename);
      if (!seg) { errors.push(`seams[${k}]: "${pid}" has no edge "${ename}". Its edges are ${edgeNames(b).join(", ")}.`); return undefined; }
      return { panel: pid, a: seg[0], b: seg[1] };
    });
    if (refs[0] && refs[1]) seams.push({ label: pair.label ?? `${pair.a} meets ${pair.b}`, a: refs[0], b: refs[1] });
  });
  if (errors.length) return fail();

  // pieces and expectations
  const pieceMeta = new Map((net.pieces ?? []).map((p) => [p.id, p]));
  const pieces: Piece[] = pieceIds.map((id) => ({
    id, label: pieceMeta.get(id)?.label ?? (pieceIds.length === 1 ? net.name : id),
    root: roots.find((r) => (r.net.piece ?? "main") === id)!.net.id,
  }));
  const expect: Record<string, PieceExpectation> = {};
  for (const id of pieceIds) {
    const m = pieceMeta.get(id);
    const size = m?.size ?? (pieceIds.length === 1 ? net.size : undefined);
    const faces = m?.closedSides ?? (pieceIds.length === 1 ? net.closedSides : undefined);
    if (size !== undefined && !(Array.isArray(size) && size.length === 3 && size.every(isNum))) errors.push(`size must be three numbers in mm, e.g. [60, 40, 100].`);
    const e: PieceExpectation = {};
    if (size) e.bbox = size;
    if (faces !== undefined) e.faces = faces;
    if (size || faces !== undefined) expect[id] = e;
  }
  if (errors.length) return fail();
  if (net.front !== undefined && !built.has(net.front)) warnings.push(`front: unknown panel "${net.front}"; ignored.`);

  const pattern: Pattern = {
    format: PATTERN_FORMAT,
    name: String(net.name ?? "Custom box"),
    template: "free",
    units: "mm",
    material: { name: "board", thickness, finish },
    panels, seams, glue, pieces, steps,
    expect: Object.keys(expect).length ? expect : undefined,
    view: net.front && built.has(net.front) ? { front: net.front } : undefined,
    notes: net.notes?.length ? net.notes.map(String) : undefined,
  };
  return { pattern, errors, warnings, edges, nameEdge };
}

function distPointSeg(p: Vec2, a: Vec2, b: Vec2): number {
  const ab = sub2(b, a), l2 = dot2(ab, ab);
  const t = l2 < 1e-12 ? 0 : Math.max(0, Math.min(1, dot2(sub2(p, a), ab) / l2));
  return dist2(p, add2(a, scale2(ab, t)));
}

/** The actual straight segment of an outline that runs along the named edge of the unrounded shape (CCW order). */
function edgeSegment(b: { base: Vec2[]; outline: Vec2[]; alias: Map<string, number> }, name: string): [Vec2, Vec2] | undefined {
  let k = b.alias.get(name) ?? -1;
  if (k < 0 && /^e\d+$/.test(name)) k = Number(name.slice(1));
  if (k < 0 || k >= b.base.length) return undefined;
  const A = b.base[k], B = b.base[(k + 1) % b.base.length];
  if (b.outline === b.base) return [A, B];
  const d = sub2(B, A), L = Math.hypot(d[0], d[1]);
  let best: [Vec2, Vec2] | undefined, bestLen = 0;
  const o = b.outline;
  for (let i = 0; i < o.length; i++) {
    const p = o[i], q = o[(i + 1) % o.length];
    const off = (x: Vec2) => Math.abs(cross2(d, sub2(x, A))) / L;
    if (off(p) > 0.01 || off(q) > 0.01) continue;
    if (dot2(sub2(q, p), d) <= 0) continue;
    const len = dist2(p, q);
    if (len > bestLen) { bestLen = len; best = [p, q]; }
  }
  return best;
}

const labelOf = (np: NetPanel) => np.label ?? np.id.replace(/[-_]+/g, " ").replace(/^./, (c) => c.toUpperCase());

export function listNames(xs: string[]): string {
  if (xs.length <= 1) return xs.join("");
  return `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
}
