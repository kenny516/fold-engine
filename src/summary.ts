import type { Pattern } from "./pattern.js";
import type { Report } from "./validate.js";
import { stepGuideText } from "./instructions.js";

/** Plain-text report written for an AI agent to read and act on. */
export function reportText(p: Pattern, r: Report, files: Record<string, string> = {}, extra: string[] = []): string {
  const L: string[] = [];
  L.push(`${p.name}`);
  L.push(r.ok ? `RESULT: folds correctly. ${r.summary}` : `RESULT: NOT READY. ${r.summary}`);
  L.push("");
  L.push("Checks:");
  for (const c of r.checks) L.push(`  ${c.passed ? "✓" : "✗"} ${c.name}: ${c.detail}`);
  if (r.issues.length) {
    L.push("");
    L.push("Issues:");
    for (const i of r.issues) {
      L.push(`  [${i.severity.toUpperCase()} ${i.code}] ${i.message}${i.panels?.length ? ` (panels: ${i.panels.join(", ")})` : ""}`);
      if (i.fix) L.push(`      fix: ${i.fix}`);
    }
  }
  const m = r.measurements;
  L.push("");
  L.push("Measurements:");
  for (const pc of m.pieces) {
    const faces = p.expect?.[pc.piece]?.faces !== undefined ? `, ${pc.facesClosed} closed sides` : "";
    L.push(`  ${pc.label}: inside ${pc.inside.join(" × ")} mm, outside ${pc.outside.join(" × ")} mm (bounding box)${faces}`);
  }
  L.push(`  Flat layout ${m.sheet.width} × ${m.sheet.height} mm, board ${(m.boardArea / 100).toFixed(0)} cm², cut ${(m.cutLength / 10).toFixed(0)} cm, fold ${(m.creaseLength / 10).toFixed(0)} cm, glue ${(m.glueArea / 100).toFixed(1)} cm²`);
  if (p.notes?.length) { L.push(""); for (const n of p.notes) L.push(`Note: ${n}`); }
  if (extra.length) { L.push(""); L.push(...extra); }
  if (p.steps.length) {
    L.push("");
    L.push("Assembly, step by step (give these to the person folding it; the 3D preview also has a step-by-step mode):");
    L.push(stepGuideText(p));
  }
  const fk = Object.entries(files);
  if (fk.length) {
    L.push("");
    L.push("Files:");
    const what: Record<string, string> = { svg: "printable dieline", cricut: "Cricut / Silhouette cut file", laser: "laser cut file (red cut, blue score)", dxf: "DXF for laser / CAD", json: "pattern (edit and re-check)", preview: "3D fold preview, open in a browser" };
    for (const [k, v] of fk) L.push(`  ${v}  (${what[k] ?? k})`);
  }
  return L.join("\n");
}
