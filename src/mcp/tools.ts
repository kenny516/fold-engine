import { resolve } from "node:path";
import { describeTemplates, buildFromTemplate, ParamError, TEMPLATES } from "../templates/index.js";
import { validate, SHEETS } from "../validate.js";
import { writePattern, loadPattern, asPattern, ALL_FORMATS, Format } from "../files.js";
import { reportText } from "../summary.js";
import { toSvg } from "../export/svg.js";
import { toDxf } from "../export/dxf.js";
import { slugify } from "../export/preview.js";
import type { Pattern } from "../pattern.js";
import { Tool, ToolResult, text, fail } from "./protocol.js";

export const parseSheet = (s?: unknown): string | [number, number] | undefined => {
  if (typeof s !== "string" || !s) return undefined;
  const m = /^(\d+(?:\.\d+)?)\s*[x×]\s*(\d+(?:\.\d+)?)$/i.exec(s.trim());
  return m ? [Number(m[1]), Number(m[2])] : s;
};

const sheetProp = { type: "string", description: `Sheet the layout must fit: ${Object.keys(SHEETS).join(", ")}, or "WxH" in mm (e.g. "500x700").` };
const formatsProp = (dflt: string) => ({
  type: "array", items: { type: "string", enum: ALL_FORMATS },
  description: `Outputs. svg = printable dieline, cricut / laser = machine cut files, dxf = CAD / laser, json = editable pattern, preview = animated 3D fold preview. Default: ${dflt}.`,
});
const patternProps = (withPath: boolean) => ({
  pattern: { type: "object", description: `A pattern object (the JSON from make_box, possibly edited).${withPath ? " Give this or path." : ""}` },
  ...(withPath ? { path: { type: "string", description: "Path to a pattern .json file. Give this or pattern." } } : {}),
});
const paramsProp = { type: "object", additionalProperties: { type: ["number", "string"] }, description: 'Template parameters, e.g. {"length": 60, "width": 40, "height": 100, "thickness": 0.4, "finish": "white"}. Missing ones use defaults.' };
const templateProp = { type: "string", enum: TEMPLATES.map((t) => t.id), description: "Template id from list_box_templates." };

const getFormats = (f: unknown): Format[] | undefined => {
  if (!Array.isArray(f)) return undefined;
  const bad = f.filter((x) => !ALL_FORMATS.includes(x));
  if (bad.length) throw new Error(`Unknown format ${bad.join(", ")}. Use: ${ALL_FORMATS.join(", ")}.`);
  return f as Format[];
};
const build = (a: Record<string, any>): Pattern | ToolResult => {
  try { return buildFromTemplate(String(a.template), a.params ?? {}); }
  catch (e) { return fail(e instanceof ParamError ? `Invalid parameters:\n- ${e.errors.join("\n- ")}` : (e as Error).message); }
};
const isResult = (x: unknown): x is ToolResult => !!x && typeof x === "object" && "content" in (x as object);

const listTool: Tool = {
  name: "list_box_templates",
  title: "List box templates",
  description: "List the parametric box families the fold engine can build (tuck end cartons, trays, lid boxes, drawers, prisms, displays), with when to use each and every parameter with its unit, default and range. Call this first to choose a template.",
  inputSchema: { type: "object", properties: {} },
  annotations: { readOnlyHint: true },
  run() {
    const t = describeTemplates();
    const lines = t.map((x) => [
      `## ${x.id} — ${x.name}`, x.summary, `Use for: ${x.useFor}`, "Parameters:",
      ...x.params.map((p) => `  - ${p.name}${p.unit ? ` (${p.unit})` : ""}: ${p.description} Default ${p.default}${p.min !== undefined ? `, min ${p.min}` : ""}${p.max !== undefined ? `, max ${p.max}` : ""}${p.options ? `, one of ${p.options.join(" | ")}` : ""}.`),
    ].join("\n"));
    return text(`All sizes are inside sizes in millimetres: the product must fit in them. Add a little play (1-2 mm) around the product.\n\n${lines.join("\n\n")}`, { templates: t });
  },
};

const CHECK_DESC = "Fold any pattern (a template result you edited, or one you wrote yourself: panels with outlines in mm, a parent panel, a fold line and an angle each) and report every problem with a fix. Use it to design custom shapes: edit the JSON, check, repeat until it folds correctly.";
const MAKE_DESC = "Build a box from a template and its sizes, fold it in 3D to check it (fold lines, closing edges, glue flaps, lids, collisions, size, closed sides, sheet size), and return the cut files and an animated 3D preview. Read the result: if it says NOT READY, change the parameters as the fixes suggest and call again.";

/** Tools for the local (stdio) server: files are written to disk. */
export function localTools(defaultOut: () => string): Tool[] {
  const getPattern = (a: Record<string, any>): Pattern => {
    if (typeof a.path === "string" && a.path) return loadPattern(resolve(a.path));
    if (a.pattern) return asPattern(typeof a.pattern === "string" ? JSON.parse(a.pattern) : a.pattern);
    throw new Error("Give either `pattern` or `path`.");
  };
  return [
    listTool,
    {
      name: "make_box", title: "Make a box pattern", description: MAKE_DESC + " Files are written to out_dir.",
      inputSchema: { type: "object", properties: { template: templateProp, params: paramsProp, sheet: sheetProp, formats: formatsProp("svg, dxf, json, preview"), out_dir: { type: "string", description: "Folder for the files. Default: ./fold-engine-output (or $FOLD_ENGINE_OUT)." }, name: { type: "string", description: "Base name for the files." } }, required: ["template"] },
      run(a) {
        const p = build(a);
        if (isResult(p)) return p;
        const report = validate(p, { sheet: parseSheet(a.sheet) });
        const files = writePattern(p, report, a.out_dir ? resolve(a.out_dir) : defaultOut(), getFormats(a.formats), a.name);
        return text(reportText(p, report, files), { ok: report.ok, report, files });
      },
    },
    {
      name: "check_pattern", title: "Check a pattern", description: CHECK_DESC,
      inputSchema: { type: "object", properties: { ...patternProps(true), sheet: sheetProp } },
      annotations: { readOnlyHint: true },
      run(a) {
        const p = getPattern(a);
        const report = validate(p, { sheet: parseSheet(a.sheet) });
        return text(reportText(p, report), { ok: report.ok, report });
      },
    },
    {
      name: "export_pattern", title: "Export a pattern", description: "Write cut files (SVG, Cricut, laser, DXF), the pattern JSON and the 3D fold preview for a pattern object or file.",
      inputSchema: { type: "object", properties: { ...patternProps(true), formats: formatsProp("all"), out_dir: { type: "string", description: "Folder for the files." }, name: { type: "string", description: "Base name for the files." }, sheet: sheetProp } },
      run(a) {
        const p = getPattern(a);
        const report = validate(p, { sheet: parseSheet(a.sheet) });
        const files = writePattern(p, report, a.out_dir ? resolve(a.out_dir) : defaultOut(), getFormats(a.formats) ?? ALL_FORMATS, a.name);
        return text(reportText(p, report, files), { ok: report.ok, files });
      },
    },
  ];
}

export interface RemoteLinks {
  /** Preview link for a template and its parameters. */
  templatePreview(template: string, params: Record<string, unknown>): string;
  /** Preview link for any pattern. */
  patternPreview(p: Pattern): string;
}

/** Tools for the hosted (HTTP) server: nothing is written; files come back as embedded resources. */
export function remoteTools(links: RemoteLinks): Tool[] {
  const files = (p: Pattern, formats: Format[], preview: string): Record<string, unknown>[] => {
    const base = slugify(p.name);
    const res = (name: string, mimeType: string, body: string) => ({ type: "resource", resource: { uri: `fold-engine://files/${name}`, mimeType, text: body } });
    const out: Record<string, unknown>[] = [];
    for (const f of formats) {
      if (f === "svg") out.push(res(`${base}.svg`, "image/svg+xml", toSvg(p, { profile: "print" })));
      if (f === "cricut") out.push(res(`${base}.cricut.svg`, "image/svg+xml", toSvg(p, { profile: "cricut" })));
      if (f === "laser") out.push(res(`${base}.laser.svg`, "image/svg+xml", toSvg(p, { profile: "laser" })));
      if (f === "dxf") out.push(res(`${base}.dxf`, "application/dxf", toDxf(p)));
      if (f === "json") out.push(res(`${base}.json`, "application/json", JSON.stringify(p)));
      if (f === "preview") out.push({ type: "resource_link", uri: preview, name: `${base} 3D preview`, mimeType: "text/html", description: "Animated 3D fold preview with the cut files to download" });
    }
    return out;
  };
  const say = (p: Pattern, r: ReturnType<typeof validate>, formats: Format[], preview: string) => {
    const names = formats.filter((f) => f !== "preview").map((f) => ({ svg: "printable SVG", cricut: "Cricut SVG", laser: "laser SVG", dxf: "DXF", json: "pattern JSON" } as Record<string, string>)[f]);
    return reportText(p, r) + `\n\n3D preview (open in a browser, the box folds itself; it also has SVG and DXF downloads):\n  ${preview}` +
      (names.length ? `\n\nAttached as resources: ${names.join(", ")}. Save them to files for the user when they want to cut the box.` : "");
  };
  const getPattern = (a: Record<string, any>): Pattern => {
    if (a.pattern) return asPattern(typeof a.pattern === "string" ? JSON.parse(a.pattern) : a.pattern);
    throw new Error("Give the pattern object.");
  };
  return [
    listTool,
    {
      name: "make_box", title: "Make a box pattern", description: MAKE_DESC + " The cut files come back as resources, with a link to the 3D preview.",
      inputSchema: { type: "object", properties: { template: templateProp, params: paramsProp, sheet: sheetProp, formats: formatsProp("svg, dxf, preview") }, required: ["template"] },
      annotations: { readOnlyHint: true },
      run(a) {
        const p = build(a);
        if (isResult(p)) return p;
        const report = validate(p, { sheet: parseSheet(a.sheet) });
        const formats = getFormats(a.formats) ?? ["svg", "dxf", "preview"];
        const preview = links.templatePreview(String(a.template), a.params ?? {});
        return { content: [{ type: "text", text: say(p, report, formats, preview) }, ...files(p, formats, preview)], structuredContent: { ok: report.ok, report, preview, pattern: p } };
      },
    },
    {
      name: "check_pattern", title: "Check a pattern", description: CHECK_DESC,
      inputSchema: { type: "object", properties: { ...patternProps(false), sheet: sheetProp }, required: ["pattern"] },
      annotations: { readOnlyHint: true },
      run(a) {
        const p = getPattern(a);
        const report = validate(p, { sheet: parseSheet(a.sheet) });
        return text(reportText(p, report), { ok: report.ok, report });
      },
    },
    {
      name: "export_pattern", title: "Export a pattern", description: "Return cut files (SVG, Cricut, laser, DXF), the pattern JSON and a 3D fold preview link for a pattern object.",
      inputSchema: { type: "object", properties: { ...patternProps(false), formats: formatsProp("svg, cricut, laser, dxf, preview"), sheet: sheetProp }, required: ["pattern"] },
      annotations: { readOnlyHint: true },
      run(a) {
        const p = getPattern(a);
        const report = validate(p, { sheet: parseSheet(a.sheet) });
        const formats = getFormats(a.formats) ?? ["svg", "cricut", "laser", "dxf", "preview"];
        const preview = links.patternPreview(p);
        return { content: [{ type: "text", text: say(p, report, formats, preview) }, ...files(p, formats, preview)], structuredContent: { ok: report.ok, report, preview } };
      },
    },
  ];
}
