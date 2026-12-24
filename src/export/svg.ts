import type { Pattern } from "../pattern.js";
import type { Vec2 } from "../geometry/vec.js";
import { bbox2, centroid, area } from "../geometry/polygon.js";
import { chain, cutSegments, creases } from "../lines.js";

export type SvgProfile = "print" | "cricut" | "laser";

export interface SvgOptions {
  /** print: annotated dieline to print and cut by hand. cricut / laser: lines only, coloured for the machine. */
  profile?: SvgProfile;
  margin?: number;
}

const STYLES: Record<SvgProfile, { cut: string; crease: string; reverse: string; width: number; dash: string; rdash: string }> = {
  print: { cut: "#111111", crease: "#2563eb", reverse: "#dc2626", width: 0.3, dash: "3 2", rdash: "5 1.5 1 1.5" },
  cricut: { cut: "#000000", crease: "#2563eb", reverse: "#2563eb", width: 0.25, dash: "", rdash: "" },
  laser: { cut: "#ff0000", crease: "#0000ff", reverse: "#0000ff", width: 0.01, dash: "", rdash: "" },
};

const f = (x: number) => (Math.round(x * 1000) / 1000).toString();
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function toSvg(p: Pattern, opts: SvgOptions = {}): string {
  const profile = opts.profile ?? "print";
  const st = STYLES[profile];
  const m = opts.margin ?? 10;
  const pts = p.panels.flatMap((x) => x.outline);
  const bb = bbox2(pts);
  const legend = profile === "print" ? 16 : 0;
  const W = bb.w + 2 * m, H = bb.h + 2 * m + legend;
  // flip y: the pattern uses y up, SVG uses y down
  const X = (x: number) => x - bb.minX + m;
  const Y = (y: number) => bb.maxY - y + m;
  const pt = (q: Vec2) => `${f(X(q[0]))},${f(Y(q[1]))}`;
  const path = (line: Vec2[]) => {
    const closed = line.length > 2 && Math.hypot(line[0][0] - line[line.length - 1][0], line[0][1] - line[line.length - 1][1]) < 0.02;
    const body = (closed ? line.slice(0, -1) : line).map((q, i) => `${i ? "L" : "M"}${pt(q)}`).join("");
    return body + (closed ? "Z" : "");
  };
  const out: string[] = [];
  out.push(`<?xml version="1.0" encoding="UTF-8"?>`);
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${f(W)}mm" height="${f(H)}mm" viewBox="0 0 ${f(W)} ${f(H)}">`);
  out.push(`<title>${esc(p.name)}</title>`);
  out.push(`<desc>Made with fold-engine. Units: millimetres. ${p.kind === "card" ? "Card" : "Board"} ${p.material.thickness} mm. Cut on the solid lines, fold on the dashed lines.</desc>`);
  if (profile === "print") {
    out.push(`<defs><pattern id="glue" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.5" stroke="#9ca3af" stroke-width="0.35"/></pattern></defs>`);
    out.push(`<g id="glue-areas" inkscape:groupmode="layer" inkscape:label="Glue">`);
    for (const panel of p.panels.filter((x) => x.role === "glue")) out.push(`<path d="${path([...panel.outline, panel.outline[0]])}" fill="url(#glue)" stroke="none"/>`);
    out.push(`</g>`);
  }
  const pieces = p.pieces.map((x) => x.id);
  out.push(`<g id="cut" inkscape:groupmode="layer" inkscape:label="Cut" fill="none" stroke="${st.cut}" stroke-width="${st.width}" stroke-linejoin="round" stroke-linecap="round">`);
  for (const piece of pieces) for (const line of chain(cutSegments(p, piece))) out.push(`<path d="${path(line)}"/>`);
  out.push(`</g>`);
  const cr = creases(p);
  const card = p.kind === "card";
  // boxes: positive angles fold away from the printed side (blue dashes), negative ones are reverse folds (red dash-dot).
  // cards: valleys (toward the printed side) in blue dashes, mountains in red dash-dot.
  const main = card ? cr.filter((x) => x.angle < 0) : cr.filter((x) => x.angle >= 0);
  const rev = card ? cr.filter((x) => x.angle >= 0) : cr.filter((x) => x.angle < 0);
  out.push(`<g id="crease" inkscape:groupmode="layer" inkscape:label="${card ? "Valley fold (score)" : "Fold (score)"}" fill="none" stroke="${st.crease}" stroke-width="${st.width}"${st.dash ? ` stroke-dasharray="${st.dash}"` : ""}>`);
  for (const c of main) out.push(`<path d="M${pt(c.a)}L${pt(c.b)}"/>`);
  out.push(`</g>`);
  if (rev.length) {
    out.push(`<g id="crease-reverse" inkscape:groupmode="layer" inkscape:label="${card ? "Mountain fold (score)" : "Reverse fold"}" fill="none" stroke="${st.reverse}" stroke-width="${st.width}"${st.rdash ? ` stroke-dasharray="${st.rdash}"` : ""}>`);
    for (const c of rev) out.push(`<path d="M${pt(c.a)}L${pt(c.b)}"/>`);
    out.push(`</g>`);
  }
  if (card && profile === "print") {
    out.push(`<g id="glue-marks" inkscape:groupmode="layer" inkscape:label="Glue tab positions" fill="none" stroke="#9ca3af" stroke-width="0.25" stroke-dasharray="1 1">`);
    for (const m of p.marks ?? []) out.push(`<path d="${path([...m.outline, m.outline[0]])}"/>`);
    out.push(`</g>`);
    out.push(`<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">`);
    for (const piece of p.pieces.filter((x) => x.id !== "card")) {
      const pts2 = p.panels.filter((x) => x.piece === piece.id).flatMap((x) => x.outline);
      if (!pts2.length) continue;
      const b = bbox2(pts2);
      out.push(`<text x="${f(X(b.minX + b.w / 2))}" y="${f(Y(b.minY) + 4.5)}" font-size="2.8">${esc(piece.label)} · glue the tabs on the marks</text>`);
    }
    for (const panel of p.panels.filter((x) => x.role === "glue")) {
      const c = centroid(panel.outline);
      out.push(`<text x="${f(X(c[0]))}" y="${f(Y(c[1]) + 0.8)}" font-size="2.2">glue</text>`);
    }
    const ly = H - legend + 6;
    out.push(`<text x="${f(m)}" y="${f(ly)}" font-size="3.2" text-anchor="start" fill="#111111">${esc(p.name)}</text>`);
    out.push(`<g font-size="2.6" text-anchor="start">`);
    out.push(`<line x1="${f(m)}" y1="${f(ly + 5)}" x2="${f(m + 8)}" y2="${f(ly + 5)}" stroke="${st.cut}" stroke-width="0.3"/><text x="${f(m + 10)}" y="${f(ly + 5.9)}">cut</text>`);
    out.push(`<line x1="${f(m + 20)}" y1="${f(ly + 5)}" x2="${f(m + 28)}" y2="${f(ly + 5)}" stroke="${st.crease}" stroke-width="0.3" stroke-dasharray="${st.dash}"/><text x="${f(m + 30)}" y="${f(ly + 5.9)}">valley fold</text>`);
    out.push(`<line x1="${f(m + 52)}" y1="${f(ly + 5)}" x2="${f(m + 60)}" y2="${f(ly + 5)}" stroke="${st.reverse}" stroke-width="0.3" stroke-dasharray="${st.rdash}"/><text x="${f(m + 62)}" y="${f(ly + 5.9)}">mountain fold (seen from the printed side)</text>`);
    out.push(`<text x="${f(m + 126)}" y="${f(ly + 5.9)}">${bb.w.toFixed(0)} × ${bb.h.toFixed(0)} mm · ${p.material.thickness} mm card</text>`);
    out.push(`</g></g>`);
  }
  if (profile === "print" && !card) {
    out.push(`<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">`);
    for (const panel of p.panels) {
      const a = area(panel.outline);
      if (a < 250) continue;
      const c = centroid(panel.outline);
      const size = Math.max(2, Math.min(4, Math.sqrt(a) / 9));
      const label = panel.role === "glue" ? "glue" : panel.label;
      out.push(`<text x="${f(X(c[0]))}" y="${f(Y(c[1]) + size * 0.35)}" font-size="${f(size)}">${esc(label)}</text>`);
    }
    const ly = H - legend + 6;
    out.push(`<text x="${f(m)}" y="${f(ly)}" font-size="3.2" text-anchor="start" fill="#111111">${esc(p.name)}</text>`);
    out.push(`<g font-size="2.6" text-anchor="start">`);
    out.push(`<line x1="${f(m)}" y1="${f(ly + 5)}" x2="${f(m + 8)}" y2="${f(ly + 5)}" stroke="${st.cut}" stroke-width="0.3"/><text x="${f(m + 10)}" y="${f(ly + 5.9)}">cut</text>`);
    out.push(`<line x1="${f(m + 22)}" y1="${f(ly + 5)}" x2="${f(m + 30)}" y2="${f(ly + 5)}" stroke="${st.crease}" stroke-width="0.3" stroke-dasharray="${st.dash}"/><text x="${f(m + 32)}" y="${f(ly + 5.9)}">fold away from you (printed side up)</text>`);
    out.push(`<rect x="${f(m + 92)}" y="${f(ly + 3.5)}" width="8" height="3" fill="url(#glue)"/><text x="${f(m + 102)}" y="${f(ly + 5.9)}">glue</text>`);
    out.push(`<text x="${f(m + 116)}" y="${f(ly + 5.9)}">${bb.w.toFixed(0)} × ${bb.h.toFixed(0)} mm · board ${p.material.thickness} mm</text>`);
    out.push(`</g></g>`);
  }
  out.push(`</svg>`);
  return out.join("\n");
}
