// Everything the site uses from the engine, straight from the repository source.
// scripts/bundle-engine.mjs bundles this file into lib/engine.bundle.js before dev and build.
export { TEMPLATES, buildFromTemplate, ParamError } from "../../src/templates/index.js";
export { COMMON_PARAMS } from "../../src/templates/types.js";
export type { ParamSpec, Template } from "../../src/templates/types.js";
export { validate, SHEETS } from "../../src/validate.js";
export type { Report, Issue } from "../../src/validate.js";
export { toSvg } from "../../src/export/svg.js";
export { toDxf } from "../../src/export/dxf.js";
export { cutSegments, creases } from "../../src/lines.js";
export { transforms, stepState } from "../../src/fold.js";
export type { Pattern, Panel } from "../../src/pattern.js";
export type { Affine } from "../../src/geometry/vec.js";
export { reportText } from "../../src/summary.js";
