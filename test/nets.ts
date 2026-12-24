/** Hand-written nets used by the tests and as examples in the skill. */
export const trayNet = {
  name: "Tray 80 x 60 x 30 mm", size: [80, 60, 30], closedSides: 5,
  panels: [
    { id: "base", width: 80, height: 60 },
    { id: "front", on: "base", edge: "bottom", height: 30 },
    { id: "back", on: "base", edge: "top", height: 30 },
    { id: "left", on: "base", edge: "left", height: 30 },
    { id: "right", on: "base", edge: "right", height: 30 },
    { id: "lf", label: "Corner flap", on: "left", edge: "bottom", height: 14, insetEnd: 0.6, taperEnd: 4, glueTo: "front" },
    { id: "lb", label: "Corner flap", on: "left", edge: "top", height: 14, insetEnd: 0.6, taperEnd: 4, glueTo: "back" },
    { id: "rf", label: "Corner flap", on: "right", edge: "bottom", height: 14, insetStart: 0.6, taperStart: 4, glueTo: "front" },
    { id: "rb", label: "Corner flap", on: "right", edge: "top", height: 14, insetStart: 0.6, taperStart: 4, glueTo: "back" },
  ],
  steps: [
    { say: "Fold the corner flaps in", folds: ["lf", "lb", "rf", "rb"] },
    { say: "Raise the walls and glue the corners", folds: ["front", "back", "left", "right"] },
  ],
};

export const tuckNet = {
  name: "Tuck box 60 x 40 x 100 mm", size: [60, 40, 100], closedSides: 6, front: "front",
  panels: [
    { id: "front", label: "Front", width: 60, height: 100 },
    { id: "right", label: "Right side", on: "front", edge: "right", height: 40 },
    { id: "back", label: "Back", on: "right", edge: "right", height: 60 },
    { id: "left", label: "Left side", on: "back", edge: "right", height: 40 },
    { id: "glue", label: "Glue flap", on: "front", edge: "left", height: 13, taper: 4, glueTo: "left" },
    { id: "bottom", label: "Bottom lid", role: "lid", on: "front", edge: "bottom", height: 40 },
    { id: "btuck", label: "Bottom tuck flap", role: "tuck", on: "bottom", edge: "bottom", height: 14, inset: 0.6, taper: 1, round: 5, layer: 1 },
    { id: "top", label: "Top lid", role: "lid", on: "back", edge: "top", height: 40 },
    { id: "ttuck", label: "Top tuck flap", role: "tuck", on: "top", edge: "top", height: 14, inset: 0.6, taper: 1, round: 5, layer: 1 },
    { id: "dRb", label: "Dust flap", role: "dust", on: "right", edge: "bottom", height: 16, inset: 0.6, taper: 6, layer: 1 },
    { id: "dRt", label: "Dust flap", role: "dust", on: "right", edge: "top", height: 16, inset: 0.6, taper: 6, layer: 1 },
    { id: "dLb", label: "Dust flap", role: "dust", on: "left", edge: "bottom", height: 16, inset: 0.6, taper: 6, layer: 1 },
    { id: "dLt", label: "Dust flap", role: "dust", on: "left", edge: "top", height: 16, inset: 0.6, taper: 6, layer: 1 },
  ],
  seams: [["left.right", "front.left"]],
  steps: [
    { say: "Fold the glue flap in", folds: ["glue"] },
    { say: "Fold the walls into a tube and glue it", folds: ["right", "back", "left"] },
    { say: "Close the bottom", folds: ["dRb", "dLb", "btuck", "bottom"] },
    { say: "Close the top", folds: ["dRt", "dLt", "ttuck", "top"] },
  ],
};
