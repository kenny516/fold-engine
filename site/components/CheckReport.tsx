import { build } from "@/lib/engine";

/** A real run of the checker on a box whose tuck flap is too long. */
export function CheckReport() {
  const { report } = build("reverse-tuck-end", { length: 60, width: 40, height: 100, tuck: 120 }, "none");
  if (!report) return null;
  const errors = report.issues.filter((i) => i.severity === "error");
  return (
    <figure className="report" aria-label="Checker output for a broken box">
      <div className="cmd">
        <code>fold-engine make reverse-tuck-end --length 60 --width 40 --height 100 --tuck 120</code>
      </div>
      <div className={`verdict${report.ok ? " ok" : ""}`}>
        <span className="dot" />
        {report.ok ? "Ready to cut" : `Not ready: ${errors.length} ${errors.length === 1 ? "problem" : "problems"} found`}
      </div>
      <ul>
        {report.checks.slice(0, 6).map((c) => (
          <li key={c.name} className={c.passed ? "" : "fail"}>
            <span className="m">{c.passed ? "✓" : "✕"}</span>
            <span>{c.name}<br /><span className="d">{c.detail}</span></span>
          </li>
        ))}
      </ul>
      {errors.slice(0, 2).map((e) => (
        <div className="issue" key={e.code + e.message}>
          <b>{e.code}</b> {e.message}
          {e.fix ? <span className="fix">Fix: {e.fix}</span> : null}
        </div>
      ))}
    </figure>
  );
}
