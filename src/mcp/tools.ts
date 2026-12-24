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
import { makeCard, writeCard, cardReportText, CARD_PRESETS, CARD_GUIDE, CardError } from "../popup/index.js";

const cardProp = { type: "object", description: "The card: {\"name\", \"card\": {\"width\", \"depth\"}, \"elements\": [...]} as described by list_popup_parts. Give this or preset." };
const presetProp = { type: "string", enum: Object.keys(CARD_PRESETS), description: "Start from an example card instead of writing one." };
const CARD_DESC = "Build a pop-up card (blocks cut from the card, or V-fold pieces glued across the spine), move it from closed to flat to check it (paper between cuts, tearing, collisions while it opens, parts sticking out of the closed card, glue tabs on the paper), and return the dieline and a 3D preview that opens and closes the card. Call list_popup_parts first. Read the result: if it says NOT READY, change the card as the fixes suggest and call again.";

const cardTools = {
  list: {
    name: "list_popup_parts",
    title: "List pop-up card parts",
    description: "How to describe a pop-up card for make_popup_card: the two kinds of element (blocks cut from the card that stand at 90°, V-folds glued across the spine that stand at 180°), every field with its unit, the roof and silhouette shapes, the rules, and example cards. Call this before make_popup_card.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    run() {
      const ex = Object.entries(CARD_PRESETS).map(([k, v]) => `## ${k}\n${v.summary}\n${JSON.stringify(v.spec)}`).join("\n\n");
      return text(`${CARD_GUIDE}\n\nExample cards (pass the name as preset, or copy and edit the JSON):\n\n${ex}`, { presets: CARD_PRESETS });
    },
  } as Tool,
};

const getCard = (a: Record<string, any>): unknown => {
  if (a.card) return typeof a.card === "string" ? JSON.parse(a.card) : a.card;
  if (a.preset) {
    const pr = CARD_PRESETS[String(a.preset)];
    if (!pr) throw new Error(`Unknown preset "${a.preset}". Available: ${Object.keys(CARD_PRESETS).join(", ")}.`);
    return pr.spec;
  }
  throw new Error("Give `card` (a card description) or `preset`.");
};
const cardFail = (e: unknown): ToolResult => fail(e instanceof CardError ? `Invalid card:\n- ${e.errors.join("\n- ")}` : (e as Error).message);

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
    cardTools.list,
    {
      name: "make_popup_card", title: "Make a pop-up card", description: CARD_DESC + " Files are written to out_dir.",
      inputSchema: { type: "object", properties: { card: cardProp, preset: presetProp, sheet: sheetProp, formats: formatsProp("svg, dxf, json, preview"), out_dir: { type: "string", description: "Folder for the files. Default: ./fold-engine-output (or $FOLD_ENGINE_OUT)." }, name: { type: "string", description: "Base name for the files." } } },
      run(a) {
        let made;
        try { made = makeCard(getCard(a), { sheet: parseSheet(a.sheet) }); } catch (e) { return cardFail(e); }
        const { pattern: p, report } = made;
        const files = writeCard(p, report, a.out_dir ? resolve(a.out_dir) : defaultOut(), getFormats(a.formats), a.name);
        return text(cardReportText(p, report, files), { ok: report.ok, report, files, card: p.card!.spec });
      },
    },
  ];
}

export interface RemoteLinks {
  /** Preview link for a template and its parameters. */
  templatePreview(template: string, params: Record<string, unknown>): string;
  /** Preview link for any pattern. */
  patternPreview(p: Pattern): string;
  /** Preview link for a pop-up card description. */
  cardPreview(spec: unknown): string;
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
    cardTools.list,
    {
      name: "make_popup_card", title: "Make a pop-up card", description: CARD_DESC + " The cut files come back as resources, with a link to the 3D preview.",
      inputSchema: { type: "object", properties: { card: cardProp, preset: presetProp, sheet: sheetProp, formats: formatsProp("svg, dxf, preview") } },
      annotations: { readOnlyHint: true },
      run(a) {
        let made, spec;
        try { spec = getCard(a); made = makeCard(spec, { sheet: parseSheet(a.sheet) }); } catch (e) { return cardFail(e); }
        const { pattern: p, report } = made;
        const formats = (getFormats(a.formats) ?? ["svg", "dxf", "preview"]);
        const preview = links.cardPreview(p.card!.spec);
        const base = slugify(p.name);
        const res = (name: string, mimeType: string, body: string) => ({ type: "resource", resource: { uri: `fold-engine://files/${name}`, mimeType, text: body } });
        const out: Record<string, unknown>[] = [];
        for (const f of formats) {
          if (f === "svg") out.push(res(`${base}.svg`, "image/svg+xml", toSvg(p, { profile: "print" })));
          if (f === "cricut") out.push(res(`${base}.cricut.svg`, "image/svg+xml", toSvg(p, { profile: "cricut" })));
          if (f === "laser") out.push(res(`${base}.laser.svg`, "image/svg+xml", toSvg(p, { profile: "laser" })));
          if (f === "dxf") out.push(res(`${base}.dxf`, "application/dxf", toDxf(p)));
          if (f === "json") out.push(res(`${base}.card.json`, "application/json", JSON.stringify(p.card!.spec)));
          if (f === "preview") out.push({ type: "resource_link", uri: preview, name: `${base} 3D preview`, mimeType: "text/html", description: "3D preview that opens and closes the card, with the cut files to download" });
        }
        const msg = cardReportText(p, report) + `\n\n3D preview (open in a browser, the card opens and closes; it also has SVG and DXF downloads):\n  ${preview}` +
          `\n\nAttached as resources: ${formats.filter((f) => f !== "preview").join(", ") || "none"}. Save them to files for the user when they want to cut the card.`;
        return { content: [{ type: "text", text: msg }, ...out], structuredContent: { ok: report.ok, report, preview, card: p.card!.spec } };
      },
    },
  ];
}

