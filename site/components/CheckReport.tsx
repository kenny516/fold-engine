import { build, reportText } from "@/lib/engine";

const CMD = "fold-engine make reverse-tuck-end --length 60 --width 40 --height 100 --tuck 120";

/** A real run of the checker on a box whose tuck flaps are too long, printed as the command line prints it. */
export function CheckReport() {
  const { pattern, report } = build("reverse-tuck-end", { length: 60, width: 40, height: 100, tuck: 120 }, "none");
  if (!pattern || !report) return null;
  const lines = reportText(pattern, report).split("\n");
  const end = lines.findIndex((l) => l.startsWith("Measurements"));
  const body = (end > 0 ? lines.slice(0, end) : lines).filter((l, i, a) => !(l === "" && a[i - 1] === ""));
  const tone = (l: string) =>
    l.startsWith("RESULT") ? (report.ok ? "ok" : "bad")
      : /^\s+✓/.test(l) ? "ok"
      : /^\s+✗/.test(l) || /\[ERROR/.test(l) ? "bad"
      : /^\s+fix:/.test(l) ? "fix"
      : /^(Checks|Issues):/.test(l) ? "dim" : "";
  return (
    <figure className="term" aria-label="Checker output for a box with tuck flaps that are too long">
      <pre>
        <span className="prompt">$ {CMD}</span>{"\n\n"}
        {body.map((l, i) => (
          <span key={i} className={tone(l)}>{l.replace(/ \(panels: [^)]*\)/, "")}{"\n"}</span>
        ))}
      </pre>
    </figure>
  );
}
