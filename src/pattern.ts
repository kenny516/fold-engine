import type { Vec2, Vec3 } from "./geometry/vec.js";

export const PATTERN_FORMAT = "fold-engine/pattern@1";

export type PanelRole = "wall" | "base" | "lid" | "tuck" | "dust" | "glue" | "flap" | "header";

export interface Hinge {
  /** Fold line on the flat sheet, in millimetres. Must be an edge of both this panel and its parent. */
  a: Vec2;
  b: Vec2;
  /** Pop-up cards: the parts of the line a-b that are actually creased (where cuts interrupt the fold). Default: all of a-b. */
  segments?: { a: Vec2; b: Vec2 }[];
}

export interface Panel {
  id: string;
  label: string;
  role: PanelRole;
  /** Which physical piece of cardboard this panel belongs to. */
  piece: string;
  /** Outline on the flat sheet (mm, y up), counter-clockwise. */
  outline: Vec2[];
  /** Panel this one folds from. The piece's root panel has none. */
  parent?: string;
  hinge?: Hinge;
  /** Fold angle in degrees when fully folded. Positive folds away from the printed (outside) face. */
  angle?: number;
  /** Assembly step at which this fold happens (1-based). */
  step?: number;
  /** Stacking order where panels lie on top of each other: 0 = outside, 1 = just inside, ... */
  layer?: number;
  /** Openings cut inside the panel (windows), counter-clockwise outlines on the flat sheet. */
  holes?: Vec2[][];
}

/** A fold that closes a loop (pop-up cards): it joins two panels that are already joined another way. */
export interface Link {
  label: string;
  panel: string;
  other: string;
  a: Vec2;
  b: Vec2;
  /** Sign only: positive = mountain seen from the printed face, negative = valley. */
  angle: number;
}

/** Print-only guide drawn on the dieline (for example where a glue tab goes). */
export interface Mark {
  outline: Vec2[];
  label?: string;
}

export interface EdgeRef {
  panel: string;
  /** The edge, as a segment on the flat sheet. */
  a: Vec2;
  b: Vec2;
}

/** Two free edges that must meet once folded (for example the closing corner of a tube). */
export interface Seam {
  label: string;
  a: EdgeRef;
  b: EdgeRef;
}

export interface GlueJoint {
  flap: string;
  target: string;
}

export interface PiecePose {
  /** Rigid motion applied to the folded piece to assemble it: rotate about `axis` through `pivot`, then translate. */
  axis: Vec3;
  pivot: Vec3;
  angle: number;
  translate: Vec3;
  /** Extra lift during the animation, mm (purely visual). */
  lift?: number;
  /** Animation only: go to translate + approach first, then slide straight in (pattern frame, mm). */
  approach?: Vec3;
}

export interface Piece {
  id: string;
  label: string;
  root: string;
  pose?: PiecePose;
  poseStep?: number;
}

export interface Step {
  n: number;
  label: string;
}

export interface PieceExpectation {
  /** Folded size between panel mid-planes, mm, in any order. */
  bbox?: [number, number, number];
  /** Number of bounding-box faces that must be fully covered by panels (6 = closed box, 5 = open tray). */
  faces?: number;
}

export interface Material {
  name: string;
  /** Board thickness (caliper), mm. */
  thickness: number;
  finish: "kraft" | "white" | "black";
}

export interface Pattern {
  format: typeof PATTERN_FORMAT;
  /** "box" (default) or "card" (pop-up card, see src/popup). */
  kind?: "box" | "card";
  name: string;
  template?: string;
  params?: Record<string, unknown>;
  units: "mm";
  material: Material;
  panels: Panel[];
  seams: Seam[];
  glue: GlueJoint[];
  pieces: Piece[];
  steps: Step[];
  expect?: Record<string, PieceExpectation>;
  /** Hints for previews. */
  view?: { front?: string; caption?: string };
  notes?: string[];
  /** Folds that close loops (pop-up cards). */
  links?: Link[];
  /** Print-only guides. */
  marks?: Mark[];
  /** Pop-up card motion data, set by src/popup/build.ts. */
  card?: import("./popup/types.js").CardData;
}
