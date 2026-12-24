// Browser-safe part of fold-engine (bundled from ../src by scripts/bundle-engine.mjs).
import { TEMPLATES, buildFromTemplate, ParamError, COMMON_PARAMS, validate, SHEETS, toSvg, toDxf, cutSegments, creases, reportText, stepGuide, FLAT_INSTRUCTION } from "./engine.bundle.js";
import type { ParamSpec, Template, Report, Pattern, StepGuide } from "./engine.bundle.js";

export { TEMPLATES, COMMON_PARAMS, SHEETS, toSvg, toDxf, cutSegments, creases, reportText, stepGuide, FLAT_INSTRUCTION };
export type { ParamSpec, Template, Report, Pattern, StepGuide };

export type Values = Record<string, number | string>;

export interface Built {
  pattern: Pattern | null;
  report: Report | null;
  errors: string[];
}

export function defaults(t: Template): Values {
  const v: Values = {};
  for (const s of [...t.params, ...COMMON_PARAMS]) v[s.name] = s.default;
  return v;
}

export function build(templateId: string, values: Values, sheet: string): Built {
  try {
    const pattern = buildFromTemplate(templateId, values);
    const report = validate(pattern, sheet === "none" ? {} : { sheet });
    return { pattern, report, errors: [] };
  } catch (e) {
    if (e instanceof ParamError) return { pattern: null, report: null, errors: e.errors };
    return { pattern: null, report: null, errors: [e instanceof Error ? e.message : String(e)] };
  }
}

export function slugify(s: string) {
  return s.replace(/×/g, "x").toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 60) || "pattern";
}

/** Short names for the picker and gallery. */
export const SHORT: Record<string, { name: string; line: string }> = {
  "reverse-tuck-end": { name: "Reverse tuck end", line: "The classic retail carton. Lids close from opposite sides." },
  "straight-tuck-end": { name: "Straight tuck end", line: "Both lids hinge from the back, for a clean front panel." },
  tray: { name: "Open tray", line: "A base and four glued walls. Good for packing and sorting." },
  telescope: { name: "Box with lid", line: "A base and a slightly larger lid that slides over it." },
  drawer: { name: "Drawer box", line: "A tray that slides inside a glued sleeve, like a matchbox." },
  prism: { name: "Prism box", line: "Three to twelve sides. Candles, tea, gifts." },
  display: { name: "Counter display", line: "Low front, sloped sides and a tall header for a logo." },
};
