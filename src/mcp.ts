#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { resolve } from "node:path";
import { describeTemplates, buildFromTemplate, ParamError, TEMPLATES } from "./templates/index.js";
import { validate, SHEETS } from "./validate.js";
import { writePattern, loadPattern, asPattern, ALL_FORMATS, Format } from "./files.js";
import { reportText } from "./summary.js";
import type { Pattern } from "./pattern.js";

const VERSION = "0.1.0";
const server = new McpServer({ name: "fold-engine", version: VERSION });
const defaultOut = () => resolve(process.env.FOLD_ENGINE_OUT ?? "fold-engine-output");
const sheetSchema = z.string().optional().describe(`Sheet the layout must fit: ${Object.keys(SHEETS).join(", ")}, or "WxH" in mm (e.g. "500x700").`);
const formatsSchema = z.array(z.enum(ALL_FORMATS as [Format, ...Format[]])).optional()
  .describe("Files to write. svg = printable dieline, cricut / laser = machine cut files, dxf = CAD / laser, json = editable pattern, preview = animated 3D fold preview (HTML). Default: svg, dxf, json, preview.");

const parseSheet = (s?: string): string | [number, number] | undefined => {
  if (!s) return undefined;
  const m = /^(\d+(?:\.\d+)?)\s*[x×]\s*(\d+(?:\.\d+)?)$/i.exec(s.trim());
  return m ? [Number(m[1]), Number(m[2])] : s;
};
const text = (t: string) => ({ content: [{ type: "text" as const, text: t }] });
const fail = (t: string) => ({ content: [{ type: "text" as const, text: t }], isError: true });

server.registerTool("list_box_templates", {
  title: "List box templates",
  description: "List the parametric box families the fold engine can build (tuck end cartons, trays, lid boxes, drawers, prisms, displays), with when to use each and every parameter with its unit, default and range. Call this first to choose a template.",
  inputSchema: {},
  annotations: { readOnlyHint: true },
}, async () => {
  const t = describeTemplates();
  const lines = t.map((x) => [
    `## ${x.id} — ${x.name}`, x.summary, `Use for: ${x.useFor}`, "Parameters:",
    ...x.params.map((p) => `  - ${p.name}${p.unit ? ` (${p.unit})` : ""}: ${p.description} Default ${p.default}${p.min !== undefined ? `, min ${p.min}` : ""}${p.max !== undefined ? `, max ${p.max}` : ""}${p.options ? `, one of ${p.options.join(" | ")}` : ""}.`),
  ].join("\n"));
  return { ...text(`All sizes are inside sizes in millimetres: the product must fit in them. Add a little play (1-2 mm) around the product.\n\n${lines.join("\n\n")}`), structuredContent: { templates: t } };
});

server.registerTool("make_box", {
  title: "Make a box pattern",
  description: "Build a box from a template and its sizes, fold it in 3D to check it (fold lines, closing edges, glue flaps, lids, collisions, size, closed sides, sheet size), and write the cut files and an animated 3D preview. Read the result: if it says NOT READY, change the parameters as the fixes suggest and call again.",
  inputSchema: {
    template: z.enum(TEMPLATES.map((t) => t.id) as [string, ...string[]]).describe("Template id from list_box_templates."),
    params: z.record(z.string(), z.union([z.number(), z.string()])).optional().describe('Template parameters, e.g. {"length": 60, "width": 40, "height": 100, "thickness": 0.4, "finish": "white"}. Missing ones use defaults.'),
    sheet: sheetSchema,
    formats: formatsSchema,
    out_dir: z.string().optional().describe("Folder for the files. Default: ./fold-engine-output (or $FOLD_ENGINE_OUT)."),
    name: z.string().optional().describe("Base name for the files."),
  },
}, async ({ template, params, sheet, formats, out_dir, name }) => {
  let p: Pattern;
  try { p = buildFromTemplate(template, params ?? {}); }
  catch (e) { return fail(e instanceof ParamError ? `Invalid parameters:\n- ${e.errors.join("\n- ")}` : (e as Error).message); }
  const report = validate(p, { sheet: parseSheet(sheet) });
  const files = writePattern(p, report, out_dir ? resolve(out_dir) : defaultOut(), formats, name);
  return { ...text(reportText(p, report, files)), structuredContent: { ok: report.ok, report, files } };
});

const patternInput = {
  pattern: z.any().optional().describe("A pattern object (the JSON written by make_box, possibly edited). Give this or path."),
  path: z.string().optional().describe("Path to a pattern .json file. Give this or pattern."),
};
const getPattern = (pattern: unknown, path?: string): Pattern => {
  if (path) return loadPattern(resolve(path));
  if (pattern) return asPattern(typeof pattern === "string" ? JSON.parse(pattern) : pattern);
  throw new Error("Give either `pattern` or `path`.");
};

server.registerTool("check_pattern", {
  title: "Check a pattern",
  description: "Fold any pattern (a template result you edited, or one you wrote yourself: panels with outlines in mm, a parent panel, a fold line and an angle each) and report every problem with a fix. Use it to design custom shapes: edit the JSON, check, repeat until it folds correctly.",
  inputSchema: { ...patternInput, sheet: sheetSchema },
  annotations: { readOnlyHint: true },
}, async ({ pattern, path, sheet }) => {
  try {
    const p = getPattern(pattern, path);
    const report = validate(p, { sheet: parseSheet(sheet) });
    return { ...text(reportText(p, report)), structuredContent: { ok: report.ok, report } };
  } catch (e) { return fail((e as Error).message); }
});

server.registerTool("export_pattern", {
  title: "Export a pattern",
  description: "Write cut files (SVG, Cricut, laser, DXF), the pattern JSON and the 3D fold preview for a pattern object or file.",
  inputSchema: { ...patternInput, formats: formatsSchema, out_dir: z.string().optional(), name: z.string().optional(), sheet: sheetSchema },
}, async ({ pattern, path, formats, out_dir, name, sheet }) => {
  try {
    const p = getPattern(pattern, path);
    const report = validate(p, { sheet: parseSheet(sheet) });
    const files = writePattern(p, report, out_dir ? resolve(out_dir) : defaultOut(), formats ?? ALL_FORMATS, name);
    return { ...text(reportText(p, report, files)), structuredContent: { ok: report.ok, files } };
  } catch (e) { return fail((e as Error).message); }
});

await server.connect(new StdioServerTransport());
