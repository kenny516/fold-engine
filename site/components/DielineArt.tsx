import { cutSegments, creases, type Pattern } from "@/lib/engine";

/** The flat pattern drawn as a dieline: board fill, cut lines and dashed fold lines. */
export function DielineArt({ pattern, cut = "#d81b78", fold = "#1a94cf", fill = "#efe3d3", stroke = 1.1, label }: {
  pattern: Pattern; cut?: string; fold?: string; fill?: string; stroke?: number; label?: string;
}) {
  const pts = pattern.panels.flatMap((p) => p.outline);
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const w = maxX - minX, h = maxY - minY;
  const m = Math.max(w, h) * 0.03;
  const X = (x: number) => +(x - minX + m).toFixed(2);
  const Y = (y: number) => +(maxY - y + m).toFixed(2);
  // keep the stroke the same visual weight whatever the box size
  const sw = (stroke * Math.max(w, h)) / 220;
  const panels = pattern.panels.map((p) => p.outline.map((q) => `${X(q[0])},${Y(q[1])}`).join(" "));
  const cuts = cutSegments(pattern);
  const folds = creases(pattern);
  return (
    <svg viewBox={`0 0 ${(w + 2 * m).toFixed(2)} ${(h + 2 * m).toFixed(2)}`} role="img" aria-label={label ?? `Flat dieline of ${pattern.name}`}>
      {panels.map((d, i) => <polygon key={i} points={d} fill={fill} />)}
      {folds.map((s, i) => (
        <line key={`f${i}`} x1={X(s.a[0])} y1={Y(s.a[1])} x2={X(s.b[0])} y2={Y(s.b[1])} stroke={fold} strokeWidth={sw} strokeDasharray={`${sw * 3} ${sw * 2.2}`} />
      ))}
      {cuts.map((s, i) => (
        <line key={`c${i}`} x1={X(s.a[0])} y1={Y(s.a[1])} x2={X(s.b[0])} y2={Y(s.b[1])} stroke={cut} strokeWidth={sw} strokeLinecap="round" />
      ))}
    </svg>
  );
}
