import type { Pattern } from "../pattern.js";
import { cutSegments, creases } from "../lines.js";

/** Minimal AutoCAD R12 DXF in millimetres: layer CUT (red) and CREASE (blue). Opens in LightBurn, Inkscape, LibreCAD, Fusion. */
export function toDxf(p: Pattern): string {
  const o: (string | number)[] = [];
  const g = (code: number, v: string | number) => o.push(code, typeof v === "number" ? (Math.round(v * 1e4) / 1e4).toString() : v);
  g(0, "SECTION"); g(2, "HEADER"); g(9, "$ACADVER"); g(1, "AC1009"); g(9, "$INSUNITS"); g(70, 4); g(0, "ENDSEC");
  g(0, "SECTION"); g(2, "TABLES"); g(0, "TABLE"); g(2, "LAYER"); g(70, 3);
  for (const [name, color] of [["CUT", 1], ["CREASE", 5], ["REVERSE_CREASE", 3]] as const) {
    g(0, "LAYER"); g(2, name); g(70, 0); g(62, color); g(6, "CONTINUOUS");
  }
  g(0, "ENDTAB"); g(0, "ENDSEC");
  g(0, "SECTION"); g(2, "ENTITIES");
  const line = (layer: string, a: [number, number], b: [number, number]) => {
    g(0, "LINE"); g(8, layer); g(10, a[0]); g(20, a[1]); g(30, 0); g(11, b[0]); g(21, b[1]); g(31, 0);
  };
  for (const s of cutSegments(p)) line("CUT", s.a, s.b);
  for (const c of creases(p)) line(c.angle < 0 ? "REVERSE_CREASE" : "CREASE", c.a, c.b);
  g(0, "ENDSEC"); g(0, "EOF");
  return o.join("\n") + "\n";
}
