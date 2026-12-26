import type { Pattern, Panel } from "./pattern.js";
import { stepCues } from "./cues.js";

export interface StepGuide {
  /** 1-based step number. */
  n: number;
  /** The step's own short label. */
  title: string;
  /** Plain sentences, one per thing to do. */
  actions: string[];
  /** Panels that fold during this step. */
  moving: string[];
  /** Pieces moved into place during this step. */
  pieces: string[];
  /** Panels that slide in behind another panel during this step (a tuck flap going inside the front). */
  tucked: string[];
}

export const FLAT_INSTRUCTION = "Cut out the pattern, crease every fold line and lay it printed side down. Each fold below goes \"in\", toward the unprinted side that becomes the inside, unless it says \"back\".";

/** Lower-case a panel label for use inside a sentence ("Left side" -> "the left side"). */
export function nameInSentence(label: string): string {
  const l = /^[A-Z][a-z]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label;
  return /^(the|a|an)\s/i.test(l) || /\d$/.test(l) ? l : `the ${l}`;
}

const plural = (w: string) => (/(s|x|ch|sh)$/.test(w) ? `${w}es` : /[^aeiou]y$/.test(w) ? `${w.slice(0, -1)}ies` : `${w}s`);
const NUMBERS = ["", "", "two", "three", "four", "five", "six", "seven", "eight"];

/** "the corner glue flap" x4 -> "the four corner glue flaps"; distinct labels are listed. */
function groupNames(labels: string[]): string {
  // "Top dust flap (left)" and "Top dust flap (right)" together read as "the two top dust flaps"
  const base = (l: string) => l.replace(/\s*\([^)]*\)$/, "");
  const byBase = new Map<string, number>();
  for (const l of labels) byBase.set(base(l), (byBase.get(base(l)) ?? 0) + 1);
  labels = labels.map((l) => (l !== base(l) && byBase.get(base(l))! > 1 ? base(l) : l));
  const counts = new Map<string, number>();
  for (const l of labels) counts.set(l, (counts.get(l) ?? 0) + 1);
  return list([...counts].map(([l, c]) => {
    if (c === 1) return nameInSentence(l);
    const base = nameInSentence(l).replace(/^the /, "");
    const m = /^(.*?)(\s*\(.*\))?$/.exec(base)!;
    return `the ${NUMBERS[c] ?? c} ${plural(m[1])}${m[2] ?? ""}`;
  }));
}

const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/** How far and which way, relative to the panel it folds from: "in" closes toward the unprinted side, so it works whatever has already moved. */
function foldPhrase(angle: number): string {
  const a = Math.abs(angle);
  if (angle < 0) return a >= 179 ? "all the way back, printed sides together" : Math.abs(a - 90) < 0.5 ? "back to a right angle" : `back by ${Math.round(a)}°`;
  if (a >= 179) return "all the way in, flat against the panel it folds from";
  if (Math.abs(a - 90) < 0.5) return "in to a right angle";
  return `in by ${Math.round(a)}°`;
}

/** Step-by-step assembly guide derived from the pattern: what folds, what gets glued, what moves, at each step. */
export function stepGuide(p: Pattern): StepGuide[] {
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const pieceById = new Map(p.pieces.map((x) => [x.id, x]));
  const chain = (id: string): Panel[] => {
    const out: Panel[] = [];
    let cur = byId.get(id);
    while (cur) { out.push(cur); cur = cur.parent ? byId.get(cur.parent) : undefined; }
    return out;
  };
  /** Step at which two panels reach their final position relative to each other. */
  const meetStep = (a: string, b: string): number => {
    const ca = chain(a), cb = chain(b);
    const ids = new Set(cb.map((x) => x.id));
    const lca = ca.find((x) => ids.has(x.id));
    const upTo = (c: Panel[]) => (lca ? c.slice(0, c.findIndex((x) => x.id === lca.id)) : c);
    let s = 0;
    for (const x of [...upTo(ca), ...upTo(cb)]) if (x.parent) s = Math.max(s, x.step ?? 1);
    if (!lca) for (const pc of [byId.get(a)?.piece, byId.get(b)?.piece]) {
      const piece = pc ? pieceById.get(pc) : undefined;
      if (piece?.pose) s = Math.max(s, piece.poseStep ?? p.steps.length);
    }
    return s;
  };
  // glue joints, grouped per step and per flap label and side: "Glue the four corner flaps to the inside of the front and the back."
  const glueAt = new Map<number, Map<string, { flaps: string[]; targets: string[] }>>();
  for (const g of p.glue) {
    const flap = byId.get(g.flap), target = byId.get(g.target);
    if (!flap || !target) continue;
    const s = Math.max(1, meetStep(g.flap, g.target));
    const side = (flap.layer ?? 0) > (target.layer ?? 0) ? "the inside of " : (flap.layer ?? 0) < (target.layer ?? 0) ? "the outside of " : "";
    const k = `${flap.label}|${side}`;
    const m = glueAt.get(s) ?? new Map();
    const e = m.get(k) ?? { flaps: [], targets: [] };
    e.flaps.push(flap.label);
    if (!e.targets.includes(target.label)) e.targets.push(target.label);
    m.set(k, e);
    glueAt.set(s, m);
  }
  const glueLines = (n: number) => [...(glueAt.get(n)?.entries() ?? [])].map(([k, e]) => {
    const side = k.split("|")[1];
    return `Glue ${groupNames(e.flaps)} to ${side}${list(e.targets.map(nameInSentence))}.`;
  });
  const cues = stepCues(p);
  const nameOf = (id: string) => byId.get(id)?.label ?? id;
  return p.steps.map((st) => {
    const cue = cues[st.n - 1];
    const moving = p.panels.filter((x) => x.parent && (x.step ?? 1) === st.n);
    // a folding panel that closes over panels already in place says so: "Fold the top lid in to a right angle, over the two top dust flaps."
    const overOf = (x: Panel) => {
      const ids = cue.covers.filter((c) => c.panel === x.id && byId.get(c.over)?.piece === x.piece).map((c) => c.over);
      return ids.length ? `, over ${groupNames(ids.map(nameOf))}` : "";
    };
    const groups = new Map<string, Panel[]>();
    for (const x of moving) {
      const k = foldPhrase(x.angle ?? 0) + overOf(x);
      groups.set(k, [...(groups.get(k) ?? []), x]);
    }
    const actions: string[] = [];
    for (const [phrase, xs] of groups) actions.push(`Fold ${groupNames(xs.map((x) => x.label))} ${phrase}.`);
    // flaps that slide in behind a wall: "Slide the top tuck flap inside the front, so the front stays on the outside."
    const tucked = cue.tucks.filter((t) => byId.get(t.panel)?.role === "tuck" && byId.get(t.panel)?.piece === byId.get(t.into)?.piece);
    const intoGroups = new Map<string, string[]>();
    for (const t of tucked) intoGroups.set(t.into, [...(intoGroups.get(t.into) ?? []), t.panel]);
    for (const [into, flaps] of intoGroups) {
      const wall = nameInSentence(nameOf(into));
      actions.push(`Slide ${groupNames([...new Set(flaps)].map(nameOf))} inside ${wall}, so ${wall} stays on the outside.`);
    }
    actions.push(...glueLines(st.n));
    const pieces = p.pieces.filter((x) => x.pose && (x.poseStep ?? p.steps.length) === st.n);
    // whole pieces fitted together: "Slide the sleeve over the tray."
    const pieceLabel = (id: string) => nameInSentence(pieceById.get(id)?.label ?? id);
    for (const piece of pieces) {
      const over = new Set(cue.covers.filter((c) => byId.get(c.panel)?.piece === piece.id && byId.get(c.over)?.piece !== piece.id).map((c) => byId.get(c.over)!.piece));
      const into = new Set(cue.tucks.filter((c) => byId.get(c.panel)?.piece === piece.id && byId.get(c.into)?.piece !== piece.id).map((c) => byId.get(c.into)!.piece));
      for (const o of over) actions.push(`Slide ${pieceLabel(piece.id)} over ${pieceLabel(o)}.`);
      for (const o of into) if (!over.has(o)) actions.push(`Slide ${pieceLabel(piece.id)} inside ${pieceLabel(o)}.`);
    }
    return { n: st.n, title: st.label, actions, moving: moving.map((x) => x.id), pieces: pieces.map((x) => x.id), tucked: [...new Set(tucked.map((t) => t.panel))] };
  });
}

/** The guide as numbered plain text, for reports. */
export function stepGuideText(p: Pattern): string {
  const g = stepGuide(p);
  const L = [`0. ${FLAT_INSTRUCTION}`];
  for (const s of g) L.push(`${s.n}. ${s.title}${s.actions.length ? `: ${s.actions.join(" ")}` : "."}`);
  return L.join("\n");
}
