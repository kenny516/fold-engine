import { build, toSvg } from "@/lib/engine";

const strip = (svg: string) => svg.replace(/^<\?xml[^>]*>/, "").replace(/ width="[^"]*mm" height="[^"]*mm"/, "");

/** The same box as the three files the engine writes. */
export function Outputs() {
  const { pattern } = build("telescope", { length: 120, width: 120, height: 60 }, "none");
  if (!pattern) return null;
  const items = [
    { profile: "print" as const, name: "Printable dieline", line: "Cut, fold and glue marks with panel names." },
    { profile: "cricut" as const, name: "Cricut and Silhouette", line: "Cut and score lines, nothing else." },
    { profile: "laser" as const, name: "Laser and DXF", line: "Red cuts, blue scores, hairline strokes." },
  ];
  return (
    <div className="outputs">
      {items.map((it) => (
        <figure key={it.profile}>
          <div className={`paper${it.profile === "print" ? "" : " thin"}`} dangerouslySetInnerHTML={{ __html: strip(toSvg(pattern, { profile: it.profile })) }} />
          <figcaption><b>{it.name}</b><span>{it.line}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}
