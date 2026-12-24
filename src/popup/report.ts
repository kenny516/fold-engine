import type { Pattern } from "../pattern.js";
import type { Report } from "../validate.js";

/** Plain-text card report written for an AI agent to read and act on. */
export function cardReportText(p: Pattern, r: Report, files: Record<string, string> = {}): string {
  const c = p.card!;
  const L: string[] = [];
  L.push(p.name);
  L.push(r.ok ? `RESULT: opens and closes correctly. ${r.summary.replace(/^Opens and closes correctly: /, "")}` : `RESULT: NOT READY. ${r.summary}`);
  L.push("");
  L.push("Checks:");
  for (const k of r.checks) L.push(`  ${k.passed ? "✓" : "✗"} ${k.name}: ${k.detail}`);
  if (r.issues.length) {
    L.push("");
    L.push("Issues:");
    for (const i of r.issues) {
      L.push(`  [${i.severity.toUpperCase()} ${i.code}] ${i.message}`);
      if (i.fix) L.push(`      fix: ${i.fix}`);
    }
  }
  const m = r.measurements;
  L.push("");
  L.push("Measurements:");
  L.push(`  Card ${c.width} × ${c.depth} mm closed, ${c.width} × ${2 * c.depth} mm open, seen at ${c.display}°`);
  L.push(`  Layout ${m.sheet.width} × ${m.sheet.height} mm, cut ${(m.cutLength / 10).toFixed(0)} cm, fold ${(m.creaseLength / 10).toFixed(0)} cm${m.glueArea ? `, glue ${(m.glueArea / 100).toFixed(1)} cm²` : ""}`);
  L.push("");
  L.push(c.display === 90
    ? "How to make it: cut the solid lines, score the folds, fold the card in half (printed side inside) and push each block forward along its folds."
    : "How to make it: cut out the card and the V-fold pieces, score the folds, fold each piece along its centre (printed side out), fold its tabs under, and glue them on the dotted marks with the card open flat.");
  const fk = Object.entries(files);
  if (fk.length) {
    L.push("");
    L.push("Files:");
    const what: Record<string, string> = { svg: "printable dieline", cricut: "Cricut / Silhouette cut file", laser: "laser cut file (red cut, blue score)", dxf: "DXF for laser / CAD", json: "card description (edit and check again)", preview: "3D preview that opens and closes the card, open in a browser" };
    for (const [k, v] of fk) L.push(`  ${v}  (${what[k] ?? k})`);
  }
  return L.join("\n");
}
