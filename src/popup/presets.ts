import type { CardSpec } from "./types.js";

/** Example cards: good starting points, all of them pass every check. */
export const CARD_PRESETS: Record<string, { summary: string; spec: CardSpec }> = {
  "old-town": {
    summary: "Kirigami street cut from one sheet: five houses with spire, gables, stepped roof, saw-tooth roof and windows. Stands at 90°.",
    spec: {
      name: "Old town",
      card: { width: 150, depth: 105 },
      elements: [
        { type: "step", x: 10, width: 20, depth: 24, height: 54, roof: "spire", windows: { rows: 4, cols: 2 }, label: "Church" },
        { type: "step", x: 34, width: 26, depth: 18, height: 34, roof: "gable", windows: { rows: 2, cols: 2 }, door: true, label: "Bakery" },
        { type: "step", x: 64, width: 24, depth: 28, height: 58, roof: "tiers", windows: { rows: 5, cols: 2 }, label: "Town hall" },
        { type: "step", x: 92, width: 22, depth: 20, height: 40, roof: "arch", windows: { rows: 3, cols: 2, shape: "arched" }, label: "Chapel" },
        { type: "step", x: 118, width: 22, depth: 22, height: 30, roof: "sawtooth", windows: { rows: 2, cols: 2 }, door: true, label: "Workshop" },
      ],
    },
  },
  castle: {
    summary: "Kirigami castle: a crenellated keep with an arched door between two spired towers. Stands at 90°.",
    spec: {
      name: "Castle",
      card: { width: 150, depth: 105 },
      elements: [
        { type: "step", x: 22, width: 20, depth: 30, height: 56, roof: "spire", windows: { rows: 3, cols: 1, shape: "arched" }, label: "West tower" },
        { type: "step", x: 46, width: 58, depth: 22, height: 42, roof: "crenels", roofHeight: 8, windows: { rows: 1, cols: 4, shape: "arched" }, door: true, label: "Keep" },
        { type: "step", x: 108, width: 20, depth: 30, height: 56, roof: "spire", windows: { rows: 3, cols: 1, shape: "arched" }, label: "East tower" },
      ],
    },
  },
  forest: {
    summary: "Three V-folds glued across the spine: a mountain range at the back, a forest in the middle, a fir tree in front. Stands when the card is open flat (180°).",
    spec: {
      name: "Into the forest",
      card: { width: 150, depth: 105, color: "#f3eee4" },
      elements: [
        { type: "vfold", at: 118, angle: 60, width: 110, height: 62, shape: "mountains", label: "Mountains" },
        { type: "vfold", at: 76, angle: 60, width: 92, height: 54, shape: "forest", label: "Forest" },
        { type: "vfold", at: 38, angle: 60, width: 52, height: 34, shape: "tree", label: "Fir tree" },
      ],
    },
  },
  love: {
    summary: "A big heart standing in the middle of the card with a small one in front of it. Stands when the card is open flat (180°).",
    spec: {
      name: "With love",
      card: { width: 150, depth: 105, color: "#f7f1ea" },
      elements: [
        { type: "vfold", at: 92, angle: 70, width: 96, height: 76, shape: "heart", label: "Big heart" },
        { type: "vfold", at: 40, angle: 70, width: 56, height: 36, shape: "heart", color: "#e2838a", label: "Small heart" },
      ],
    },
  },
};
