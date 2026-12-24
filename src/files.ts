import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { Pattern } from "./pattern.js";
import { PATTERN_FORMAT } from "./pattern.js";
import { validate, Report, ValidateOptions } from "./validate.js";
import { toSvg, SvgProfile } from "./export/svg.js";
import { toDxf } from "./export/dxf.js";
import { toPreviewHtml, slugify } from "./export/preview.js";

export type Format = "svg" | "cricut" | "laser" | "dxf" | "json" | "preview";
export const ALL_FORMATS: Format[] = ["svg", "cricut", "laser", "dxf", "json", "preview"];

export interface WrittenFiles { [k: string]: string }

export function writePattern(p: Pattern, report: Report, outDir: string, formats: Format[] = ["svg", "dxf", "json", "preview"], baseName?: string): WrittenFiles {
  const dir = resolve(outDir);
  mkdirSync(dir, { recursive: true });
  const base = baseName ? slugify(baseName) : slugify(p.name);
  const files: WrittenFiles = {};
  const put = (key: string, name: string, data: string) => { const f = join(dir, name); writeFileSync(f, data); files[key] = f; };
  for (const fmt of formats) {
    if (fmt === "svg") put("svg", `${base}.svg`, toSvg(p, { profile: "print" }));
    else if (fmt === "cricut" || fmt === "laser") put(fmt, `${base}.${fmt}.svg`, toSvg(p, { profile: fmt as SvgProfile }));
    else if (fmt === "dxf") put("dxf", `${base}.dxf`, toDxf(p));
    else if (fmt === "json") put("json", `${base}.json`, JSON.stringify(p, null, 2));
    else if (fmt === "preview") put("preview", `${base}.preview.html`, toPreviewHtml(p, report));
  }
  return files;
}

export function loadPattern(path: string): Pattern {
  const p = JSON.parse(readFileSync(path, "utf8"));
  return asPattern(p);
}

/** Light shape check so that a hand-written pattern gives a clear error before validation. */
export function asPattern(x: any): Pattern {
  if (!x || typeof x !== "object") throw new Error("A pattern must be a JSON object.");
  if (!Array.isArray(x.panels) || !x.panels.length) throw new Error("A pattern needs a non-empty `panels` array.");
  const p: Pattern = {
    format: PATTERN_FORMAT,
    name: String(x.name ?? "Custom pattern"),
    template: x.template,
    params: x.params,
    units: "mm",
    material: { name: x.material?.name ?? "board", thickness: Number(x.material?.thickness ?? 0.4), finish: x.material?.finish ?? "kraft" },
    panels: x.panels.map((q: any, i: number) => {
      if (!Array.isArray(q.outline)) throw new Error(`Panel ${q.id ?? i} needs an \`outline\` array of [x, y] points.`);
      return { role: "wall", piece: "main", label: q.id ?? `Panel ${i + 1}`, ...q };
    }),
    seams: x.seams ?? [],
    glue: x.glue ?? [],
    pieces: x.pieces ?? [],
    steps: x.steps ?? [],
    expect: x.expect,
    view: x.view,
  };
  if (!p.pieces.length) {
    const ids = [...new Set(p.panels.map((q) => q.piece))];
    p.pieces = ids.map((id) => ({ id, label: id, root: p.panels.find((q) => q.piece === id && !q.parent)?.id ?? "" }));
  }
  if (!p.steps.length) {
    const max = Math.max(1, ...p.panels.map((q) => q.step ?? 1));
    p.steps = Array.from({ length: max }, (_, i) => ({ n: i + 1, label: `Step ${i + 1}` }));
    p.panels.forEach((q) => { if (q.parent && !q.step) q.step = 1; });
  }
  return p;
}

export function checkAndWrite(p: Pattern, opts: ValidateOptions & { outDir?: string; formats?: Format[]; baseName?: string } = {}) {
  const report = validate(p, opts);
  const files = opts.outDir ? writePattern(p, report, opts.outDir, opts.formats, opts.baseName) : {};
  return { report, files };
}
