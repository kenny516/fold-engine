import type { Pattern, Material } from "../pattern.js";

export interface ParamSpec {
  name: string;
  type: "number" | "integer" | "enum";
  description: string;
  default: number | string;
  min?: number;
  max?: number;
  unit?: string;
  options?: string[];
}

export type Params = Record<string, number | string>;

export interface Template {
  id: string;
  name: string;
  summary: string;
  /** When an AI should pick this family. */
  useFor: string;
  params: ParamSpec[];
  build(p: Params, material: Material): Pattern;
}

export const COMMON_PARAMS: ParamSpec[] = [
  { name: "thickness", type: "number", unit: "mm", default: 0.4, min: 0.1, max: 3, description: "Board thickness (caliper). Paper 0.1, cardstock 0.3, folding carton 0.4-0.6, E-flute 1.5." },
  { name: "finish", type: "enum", default: "kraft", options: ["kraft", "white", "black"], description: "Board colour, used by the 3D preview." },
];

export interface ResolvedParams {
  values: Params;
  errors: string[];
}

export function resolveParams(t: Template, input: Record<string, unknown> = {}): ResolvedParams {
  const specs = [...t.params, ...COMMON_PARAMS];
  const values: Params = {};
  const errors: string[] = [];
  const known = new Set(specs.map((s) => s.name));
  for (const k of Object.keys(input)) {
    if (!known.has(k)) errors.push(`Unknown parameter "${k}" for ${t.id}. Known: ${[...known].join(", ")}.`);
  }
  for (const s of specs) {
    const raw = input[s.name];
    if (raw === undefined || raw === null || raw === "") { values[s.name] = s.default; continue; }
    if (s.type === "enum") {
      const v = String(raw);
      if (!s.options!.includes(v)) errors.push(`${s.name} must be one of ${s.options!.join(", ")} (got "${v}").`);
      values[s.name] = v;
      continue;
    }
    const v = Number(raw);
    if (!Number.isFinite(v)) { errors.push(`${s.name} must be a number (got "${raw}").`); continue; }
    if (s.type === "integer" && !Number.isInteger(v)) errors.push(`${s.name} must be a whole number (got ${v}).`);
    if (s.min !== undefined && v < s.min) errors.push(`${s.name} = ${v}${s.unit ?? ""} is below the minimum ${s.min}${s.unit ?? ""}.`);
    if (s.max !== undefined && v > s.max) errors.push(`${s.name} = ${v}${s.unit ?? ""} is above the maximum ${s.max}${s.unit ?? ""}.`);
    values[s.name] = v;
  }
  return { values, errors };
}

export const num = (p: Params, k: string) => Number(p[k]);
/** "auto" sizes are given as 0; this picks the auto value then. */
export const auto = (p: Params, k: string, fallback: number) => (Number(p[k]) > 0 ? Number(p[k]) : fallback);
export const r1 = (x: number) => Math.round(x * 10) / 10;
