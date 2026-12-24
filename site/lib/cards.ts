// Pop-up card helpers for the workshop: build and check a card, keep it in the URL, new parts.
import { buildCard, validateCard, CardError, CARD_PRESETS, CARD_DEFAULTS } from "./engine.bundle.js";
import type { Pattern, Report, CardSpec, StepSpec, VFoldSpec, ElementSpec } from "./engine.bundle.js";

export { CARD_PRESETS, CARD_DEFAULTS };
export type { CardSpec, StepSpec, VFoldSpec, ElementSpec };

export interface BuiltCard {
  pattern: Pattern | null;
  report: Report | null;
  errors: string[];
}

export function buildCardSafe(spec: CardSpec, sheet: string): BuiltCard {
  try {
    const pattern = buildCard(spec);
    const report = validateCard(pattern, sheet === "none" ? {} : { sheet });
    return { pattern, report, errors: [] };
  } catch (e) {
    if (e instanceof CardError) return { pattern: null, report: null, errors: e.errors };
    return { pattern: null, report: null, errors: [e instanceof Error ? e.message : String(e)] };
  }
}

/** Order in the picker, with short names. */
export const CARD_PICKS: { id: string; name: string; line: string }[] = [
  { id: "old-town", name: "Old town", line: "A street of five houses, cut from one sheet." },
  { id: "castle", name: "Castle", line: "A keep between two spired towers, one sheet." },
  { id: "forest", name: "Into the forest", line: "Mountains, forest and a fir tree, glued in layers." },
  { id: "love", name: "With love", line: "Two hearts standing in the open card." },
];

export const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));

export function presetSpec(id: string): CardSpec {
  return clone((CARD_PRESETS[id] ?? CARD_PRESETS["old-town"]).spec);
}

/** Cards cut from one sheet stand at 90°, glued V-folds at 180°. */
export const kindOf = (s: CardSpec): "step" | "vfold" => (s.elements[0]?.type === "vfold" ? "vfold" : "step");

const b64 = (s: string) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (s: string) => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))));

export function cardToQuery(preset: string, spec: CardSpec, sheet: string): string {
  const q = new URLSearchParams({ kind: "card", card: preset });
  if (JSON.stringify(spec) !== JSON.stringify(CARD_PRESETS[preset]?.spec)) q.set("s", b64(JSON.stringify(spec)));
  if (sheet !== "none") q.set("sheet", sheet);
  return `?${q}`;
}

export function cardFromQuery(q: URLSearchParams): { preset: string; spec: CardSpec; sheet: string } {
  const preset = CARD_PRESETS[q.get("card") ?? ""] ? q.get("card")! : "old-town";
  let spec = presetSpec(preset);
  const s = q.get("s");
  if (s) {
    try {
      const parsed = JSON.parse(unb64(s));
      if (parsed && Array.isArray(parsed.elements)) spec = parsed;
    } catch { /* keep the preset */ }
  }
  return { preset, spec, sheet: q.get("sheet") ?? "none" };
}

/** A new part that fits in the free space of the card, or near the middle. */
export function newPart(spec: CardSpec): ElementSpec {
  const W = spec.card?.width ?? CARD_DEFAULTS.width;
  const D = spec.card?.depth ?? CARD_DEFAULTS.depth;
  if (kindOf(spec) === "vfold") {
    const vs = spec.elements.filter((e): e is VFoldSpec => e.type === "vfold");
    const angle = vs[0]?.angle ?? 60;
    const minAt = Math.min(...vs.map((e) => e.at), W);
    const at = Math.max(24, Math.round(minAt - 30));
    const height = Math.max(16, Math.round(Math.min(40, (at / Math.sin((angle * Math.PI) / 180)) * 0.9)));
    return { type: "vfold", at, angle, width: Math.round(Math.min(D * 0.8, height * 1.4)), height, shape: "tree", label: `Part ${spec.elements.length + 1}` };
  }
  const steps = spec.elements.filter((e): e is StepSpec => e.type === "step").sort((a, b) => a.x - b.x);
  // widest free gap along the spine
  let best = { x: 5, w: 0 };
  let cur = 5;
  for (const s of steps) {
    if (s.x - 3 - cur > best.w) best = { x: cur, w: s.x - 3 - cur };
    cur = s.x + s.width + 3;
  }
  if (W - 5 - cur > best.w) best = { x: cur, w: W - 5 - cur };
  const width = Math.max(10, Math.min(24, Math.floor(best.w)));
  const x = best.w >= 10 ? Math.round(best.x + (best.w - width) / 2) : Math.round(W / 2 - width / 2);
  return { type: "step", x, width, depth: Math.round(D * 0.2), height: Math.round(D * 0.32), roof: "gable", windows: { rows: 2, cols: 2 }, label: `Part ${spec.elements.length + 1}` };
}

export const ROOF_NAMES: [NonNullable<StepSpec["roof"]>, string][] = [
  ["flat", "Flat"], ["gable", "Gable"], ["arch", "Arch"], ["tiers", "Tiers"], ["spire", "Spire"], ["crenels", "Crenels"], ["sawtooth", "Saw-tooth"],
];
export const SHAPE_NAMES: [NonNullable<VFoldSpec["shape"]>, string][] = [
  ["tree", "Tree"], ["forest", "Forest"], ["mountains", "Mountains"], ["heart", "Heart"], ["house", "House"], ["castle", "Castle"], ["rect", "Panel"],
];
export const WINDOW_SHAPES: ["square" | "arched" | "round", string][] = [["square", "Square"], ["arched", "Arched"], ["round", "Round"]];
export const PAPERS: [string, string][] = [["#f5f1e8", "Ivory"], ["#fbfbf8", "White"], ["#f3eee4", "Cream"], ["#d9b48a", "Kraft"], ["#2c2c30", "Black"]];
/** Colours the engine gives V-fold pieces with no colour of their own (src/popup/build.ts). */
export const V_COLORS: Record<string, string> = {
  tree: "#5d8a5e", forest: "#3f6b4c", mountains: "#7189a8", heart: "#cf4a52", house: "#c98a5b", castle: "#a3a7ad", rect: "#e0be63", custom: "#8b7bb5",
};
export const partColor = (e: ElementSpec, card: CardSpec) =>
  e.color ?? (e.type === "vfold" ? V_COLORS[e.shape ?? "rect"] ?? V_COLORS.custom : card.card?.color ?? CARD_DEFAULTS.color);
export const INKS: string[] = ["#cf4a52", "#e2838a", "#e0be63", "#c98a5b", "#5d8a5e", "#3f6b4c", "#7189a8", "#8b7bb5", "#a3a7ad"];
