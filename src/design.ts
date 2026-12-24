import { compileNet, NetResult } from "./net.js";
import { edgeReport, EdgeReport } from "./edges.js";
import { validate, Report, ValidateOptions } from "./validate.js";
import { reportText } from "./summary.js";
import type { Pattern } from "./pattern.js";

export interface DesignResult {
  ok: boolean;
  pattern?: Pattern;
  report?: Report;
  net: NetResult;
  edges?: EdgeReport;
  text: string;
}

/** Build a free pattern from a net, fold it and check it, and describe the result for an AI to act on. */
export function designNet(input: unknown, opts: ValidateOptions = {}): DesignResult {
  const net = compileNet(input);
  if (!net.pattern) {
    const name = (input as { name?: string })?.name ?? "Custom box";
    const L = [String(name), "RESULT: THE NET CANNOT BE BUILT YET. Fix these in the net and call again:", ...net.errors.map((e) => `  - ${e}`)];
    if (net.warnings.length) L.push("", "Also:", ...net.warnings.map((w) => `  - ${w}`));
    const built = Object.entries(net.edges);
    if (built.length) L.push("", "Edges of the panels built so far:", ...built.map(([id, e]) => `  ${id}: ${e.join(", ")}`));
    return { ok: false, net, text: L.join("\n") };
  }
  const p = net.pattern;
  const report = validate(p, opts);
  let edges: EdgeReport | undefined;
  try { edges = edgeReport(p, net.nameEdge); } catch { edges = undefined; }
  for (const w of net.warnings) report.issues.push({ severity: "warning", code: "NET", message: w });
  // closed sides are counted on the bounding box: say so where the shape is not a plain box
  const boxy = p.panels.every((x) => !x.parent || Math.abs(Math.abs(x.angle ?? 90) - 90) < 0.5 || Math.abs(Math.abs(x.angle ?? 90) - 180) < 0.5);
  for (const i of report.issues) if (i.code === "NOT_CLOSED") {
    i.fix = boxy
      ? "A lid or wall is smaller than the side it should cover. closedSides counts the sides of the folded bounding box that are fully covered, so walls of different heights or sloped walls never close one: leave closedSides out for those."
      : "closedSides counts fully covered sides of the folded bounding box, which only works for boxes with square corners. Leave it out for prisms, hexagons and other angled shapes (seams and lids check those).";
  }
  if (edges) report.issues.push(...edges.issues);
  const extra: string[] = [];
  if (edges?.open.length) extra.push(`Open edges once folded (nothing closes against them): ${edges.open.slice(0, 12).join(", ")}${edges.open.length > 12 ? ", ..." : ""}. Fine for an opening, a sign of a missing panel otherwise.`);
  extra.push("", "Panel edges, for the next change:", ...Object.entries(net.edges).map(([id, e]) => `  ${id}: ${e.join(", ")}`));
  return { ok: report.ok, pattern: p, report, net, edges, text: reportText(p, report, {}, extra) };
}
