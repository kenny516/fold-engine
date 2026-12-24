#!/usr/bin/env node
/**
 * fold-engine MCP server: newline-delimited JSON-RPC 2.0 over stdio, no dependencies.
 * Tools: list_box_templates, make_box, check_pattern, export_pattern.
 * It only reads and writes files on this computer; it makes no network requests.
 */
import { resolve } from "node:path";
import { createInterface } from "node:readline";
import { describeTemplates, buildFromTemplate, ParamError, TEMPLATES } from "./templates/index.js";
import { validate, SHEETS } from "./validate.js";
import { writePattern, loadPattern, asPattern, ALL_FORMATS, Format } from "./files.js";
import { reportText } from "./summary.js";
import type { Pattern } from "./pattern.js";

export const VERSION = "0.1.0";
const PROTOCOLS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

const defaultOut = () => resolve(process.env.FOLD_ENGINE_OUT ?? "fold-engine-output");
const parseSheet = (s?: unknown): string | [number, number] | undefined => {
  if (typeof s !== "string" || !s) return undefined;
  const m = /^(\d+(?:\.\d+)?)\s*[x×]\s*(\d+(?:\.\d+)?)$/i.exec(s.trim());
  return m ? [Number(m[1]), Number(m[2])] : s;
};

const sheetProp = { type: "string", description: `Sheet the layout must fit: ${Object.keys(SHEETS).join(", ")}, or "WxH" in mm (e.g. "500x700").` };
const formatsProp = {
  type: "array", items: { type: "string", enum: ALL_FORMATS },
  description: "Files to write. svg = printable dieline, cricut / laser = machine cut files, dxf = CAD / laser, json = editable pattern, preview = animated 3D fold preview (HTML). Default: svg, dxf, json, preview.",
};
const patternProps = {
  pattern: { type: "object", description: "A pattern object (the JSON written by make_box, possibly edited). Give this or path." },
  path: { type: "string", description: "Path to a pattern .json file. Give this or pattern." },
};

interface ToolResult { content: { type: "text"; text: string }[]; structuredContent?: unknown; isError?: boolean }
const text = (t: string, structured?: unknown): ToolResult => ({ content: [{ type: "text", text: t }], ...(structured ? { structuredContent: structured } : {}) });
const fail = (t: string): ToolResult => ({ content: [{ type: "text", text: t }], isError: true });

const getPattern = (a: Record<string, any>): Pattern => {
  if (typeof a.path === "string" && a.path) return loadPattern(resolve(a.path));
  if (a.pattern) return asPattern(typeof a.pattern === "string" ? JSON.parse(a.pattern) : a.pattern);
  throw new Error("Give either `pattern` or `path`.");
};
const getFormats = (f: unknown): Format[] | undefined => {
  if (!Array.isArray(f)) return undefined;
  const bad = f.filter((x) => !ALL_FORMATS.includes(x));
  if (bad.length) throw new Error(`Unknown format ${bad.join(", ")}. Use: ${ALL_FORMATS.join(", ")}.`);
  return f as Format[];
};

interface Tool {
  name: string; title: string; description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, boolean>;
  run(args: Record<string, any>): ToolResult;
}

export const TOOLS: Tool[] = [
  {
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
  },
  {
    name: "make_box",
    title: "Make a box pattern",
    description: "Build a box from a template and its sizes, fold it in 3D to check it (fold lines, closing edges, glue flaps, lids, collisions, size, closed sides, sheet size), and write the cut files and an animated 3D preview. Read the result: if it says NOT READY, change the parameters as the fixes suggest and call again.",
    inputSchema: {
      type: "object",
      properties: {
        template: { type: "string", enum: TEMPLATES.map((t) => t.id), description: "Template id from list_box_templates." },
        params: { type: "object", additionalProperties: { type: ["number", "string"] }, description: 'Template parameters, e.g. {"length": 60, "width": 40, "height": 100, "thickness": 0.4, "finish": "white"}. Missing ones use defaults.' },
        sheet: sheetProp,
        formats: formatsProp,
        out_dir: { type: "string", description: "Folder for the files. Default: ./fold-engine-output (or $FOLD_ENGINE_OUT)." },
        name: { type: "string", description: "Base name for the files." },
      },
      required: ["template"],
    },
    run(a) {
      let p: Pattern;
      try { p = buildFromTemplate(String(a.template), a.params ?? {}); }
      catch (e) { return fail(e instanceof ParamError ? `Invalid parameters:\n- ${e.errors.join("\n- ")}` : (e as Error).message); }
      const report = validate(p, { sheet: parseSheet(a.sheet) });
      const files = writePattern(p, report, a.out_dir ? resolve(a.out_dir) : defaultOut(), getFormats(a.formats), a.name);
      return text(reportText(p, report, files), { ok: report.ok, report, files });
    },
  },
  {
    name: "check_pattern",
    title: "Check a pattern",
    description: "Fold any pattern (a template result you edited, or one you wrote yourself: panels with outlines in mm, a parent panel, a fold line and an angle each) and report every problem with a fix. Use it to design custom shapes: edit the JSON, check, repeat until it folds correctly.",
    inputSchema: { type: "object", properties: { ...patternProps, sheet: sheetProp } },
    annotations: { readOnlyHint: true },
    run(a) {
      const p = getPattern(a);
      const report = validate(p, { sheet: parseSheet(a.sheet) });
      return text(reportText(p, report), { ok: report.ok, report });
    },
  },
  {
    name: "export_pattern",
    title: "Export a pattern",
    description: "Write cut files (SVG, Cricut, laser, DXF), the pattern JSON and the 3D fold preview for a pattern object or file.",
    inputSchema: {
      type: "object",
      properties: { ...patternProps, formats: formatsProp, out_dir: { type: "string", description: "Folder for the files." }, name: { type: "string", description: "Base name for the files." }, sheet: sheetProp },
    },
    run(a) {
      const p = getPattern(a);
      const report = validate(p, { sheet: parseSheet(a.sheet) });
      const files = writePattern(p, report, a.out_dir ? resolve(a.out_dir) : defaultOut(), getFormats(a.formats) ?? ALL_FORMATS, a.name);
      return text(reportText(p, report, files), { ok: report.ok, files });
    },
  },
];

type Msg = { jsonrpc: "2.0"; id?: string | number | null; method?: string; params?: any };

export function handle(msg: Msg): object | null {
  const reply = (result: unknown) => ({ jsonrpc: "2.0", id: msg.id, result });
  const error = (code: number, message: string) => ({ jsonrpc: "2.0", id: msg.id ?? null, error: { code, message } });
  const isRequest = msg.id !== undefined && msg.id !== null;
  switch (msg.method) {
    case "initialize": {
      const asked = msg.params?.protocolVersion;
      return reply({
        protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "fold-engine", title: "Fold Engine", version: VERSION },
        instructions: "Packaging engine: call list_box_templates, then make_box with inside sizes in mm. Only call a pattern ready when the result says it folds correctly.",
      });
    }
    case "ping":
      return reply({});
    case "tools/list":
      return reply({ tools: TOOLS.map(({ run, ...t }) => t) });
    case "tools/call": {
      const tool = TOOLS.find((t) => t.name === msg.params?.name);
      if (!tool) return error(-32602, `Unknown tool: ${msg.params?.name}`);
      try { return reply(tool.run(msg.params?.arguments ?? {})); }
      catch (e) { return reply(fail((e as Error).message)); }
    }
    default:
      if (!isRequest) return null; // notifications such as notifications/initialized
      return error(-32601, `Method not found: ${msg.method}`);
  }
}

function serve() {
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  const send = (o: object) => process.stdout.write(JSON.stringify(o) + "\n");
  rl.on("line", (line) => {
    if (!line.trim()) return;
    let msg: Msg;
    try { msg = JSON.parse(line); }
    catch { send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); return; }
    const batch = Array.isArray(msg) ? msg : [msg];
    for (const m of batch) { const r = handle(m); if (r) send(r); }
  });
}

serve();
