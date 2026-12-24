import type { Vec2 } from "../geometry/vec.js";

/**
 * Pop-up card description, the input an AI writes.
 *
 * Card frame on the flat sheet (mm, y up): the spine (centre fold) runs along the x axis from x = 0 to
 * x = card.width. Page 1 is below it (y from -card.depth to 0), page 2 above it (y from 0 to card.depth).
 * The printed face is the inside of the card, where the pop-ups stand.
 */
export interface CardSpec {
  name?: string;
  card?: {
    /** Length of the spine, mm. */
    width?: number;
    /** Depth of each page, from the spine to the page edge, mm. */
    depth?: number;
    /** Paper thickness, mm (cardstock 0.25 to 0.35). */
    thickness?: number;
    /** Paper colour for the 3D preview (CSS hex). */
    color?: string;
  };
  elements: ElementSpec[];
}

export type ElementSpec = StepSpec | VFoldSpec;

/** Parallel fold cut from the card itself (kirigami): a block that stands up when the card is open at 90°. */
export interface StepSpec {
  type: "step";
  /** Left edge of the block along the spine, mm from the card's left edge. */
  x: number;
  /** Width along the spine, mm. */
  width: number;
  /** Distance from the spine to the block's front face, on page 1, mm. */
  depth: number;
  /** Height of the front face, mm (also how far the cut runs into page 2). */
  height: number;
  /** Shape of the top of the front face: rises above the block, in the front face's plane. */
  roof?: "flat" | "gable" | "arch" | "tiers" | "spire" | "crenels" | "sawtooth" | "custom";
  /** Height of the roof above the block's top, mm. 0 = automatic. */
  roofHeight?: number;
  /** Custom roof: [u, v] points, u across the face from 0 to width, v up from the block's top. First and last v must be 0. */
  roofPoints?: Vec2[];
  /** Window grid cut in the front face. */
  windows?: { rows: number; cols: number; shape?: "square" | "arched" | "round" };
  /** Cut a door at the bottom of the front face. */
  door?: boolean;
  label?: string;
  /** Preview only: the card's colour is used when not set. */
  color?: string;
}

/** V-fold: a separate piece glued across the spine with two tabs; stands up when the card is open flat (180°). */
export interface VFoldSpec {
  type: "vfold";
  /** Where the foot of the piece's centre fold sits on the spine, mm from the card's left edge. The piece leans toward x = 0 when the card closes. */
  at: number;
  /** Angle between each glue line and the spine, degrees (20 to 80). Small angles stand more upright and open wide. */
  angle?: number;
  /** Full width of the piece, mm (both halves). */
  width: number;
  /** Height of the piece above the page, mm. */
  height: number;
  shape?: "tree" | "forest" | "mountains" | "heart" | "house" | "castle" | "rect" | "custom";
  /** Custom outline: [x, y] points, x from -width/2 to width/2, y from 0 (on the page) to height. */
  points?: Vec2[];
  /** Depth of the glue tabs, mm. */
  tab?: number;
  label?: string;
  /** Preview only. */
  color?: string;
}

/** How each panel of a card moves with the opening angle. */
export type Motion =
  /** Page 1: does not move. */
  | { kind: "base" }
  /** Rotates by k × (180° - opening) about the line y = axisY (parallel to the spine), after its parent. Positive closes toward the printed face. */
  | { kind: "turn"; parent?: string; axisY: number; k: number }
  /** A half (or a tab) of a V-fold piece. The piece's own frame: centre fold along +y from `origin`, base on y = origin.y. */
  | { kind: "vfold"; part: "left" | "right" | "tab-left" | "tab-right"; origin: Vec2; at: number; angle: number };

export interface CardData {
  spec: CardSpec;
  width: number;
  depth: number;
  /** Opening angle at which the card is meant to be seen, degrees (90 or 180). */
  display: number;
  motions: Record<string, Motion>;
  /** Panels glued flat on another panel (V-fold tabs on their page). */
  glued: { panel: string; target: string }[];
  /** Panel colours for the preview. */
  colors: Record<string, string>;
  /** Element index of each panel. */
  element: Record<string, number>;
}
