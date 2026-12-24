"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TEMPLATES, COMMON_PARAMS, SHORT, build, defaults, slugify, toSvg, toDxf, type ParamSpec, type Values, type Pattern } from "@/lib/engine";
import type { FoldViewer, ViewerState } from "@/lib/viewer";
import { DielineArt } from "@/components/DielineArt";
import { Nav } from "@/components/Nav";

const LABELS: Record<string, string> = {
  length: "Length", width: "Width", height: "Height", tuck: "Tuck flap", glue: "Glue flap", dust: "Dust flap",
  lidDepth: "Lid depth", clearance: "Clearance", open: "Drawer pulled out", sides: "Sides", diameter: "Width across",
  front: "Front height", back: "Back height", header: "Header", thickness: "Board thickness",
};
const SHEET_OPTIONS: [string, string][] = [
  ["none", "Any size"], ["A4", "A4"], ["A3", "A3"], ["letter", "US Letter"], ["tabloid", "Tabloid"],
  ["cricut-12x12", "Cricut mat 12 × 12 in"], ["cricut-12x24", "Cricut mat 12 × 24 in"],
];
const FINISHES: [string, string, string][] = [["kraft", "Kraft", "#c4986a"], ["white", "White", "#f3f1ec"], ["black", "Black", "#242427"]];

/** Slider range: the full range is long for some sizes, so the slider covers the useful part and the box takes any value. */
function sliderMax(s: ParamSpec) {
  const max = s.max ?? 100;
  if (s.unit !== "mm" || s.name === "thickness") return max;
  return Math.min(max, Math.max(Number(s.default) * 3, 60));
}
const isAuto = (s: ParamSpec) => s.min === 0 && Number(s.default) === 0 && /auto/i.test(s.description);
const stepOf = (s: ParamSpec) => (s.type === "integer" ? 1 : s.name === "thickness" || s.name === "clearance" ? 0.05 : s.unit === "%" ? 1 : 0.5);

function readUrl(): { box: string; values: Values; sheet: string } {
  const q = new URLSearchParams(window.location.search);
  const t = TEMPLATES.find((x) => x.id === q.get("box")) ?? TEMPLATES[0];
  const values = defaults(t);
  for (const s of [...t.params, ...COMMON_PARAMS]) {
    const raw = q.get(s.name);
    if (raw === null) continue;
    values[s.name] = s.type === "enum" ? raw : Number(raw);
  }
  return { box: t.id, values, sheet: q.get("sheet") ?? "none" };
}

function download(name: string, text: string, type: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function Field({ spec, value, onChange }: { spec: ParamSpec; value: number; onChange: (v: number) => void }) {
  const max = sliderMax(spec);
  const min = spec.min ?? 0;
  const auto = isAuto(spec);
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]);
  const id = `f-${spec.name}`;
  const pct = Math.max(0, Math.min(100, ((Math.min(value, max) - min) / (max - min)) * 100));
  const help = spec.description.replace(/^Inside /, "Inside ");
  return (
    <div className="field">
      <div className="row">
        <label htmlFor={id}>{LABELS[spec.name] ?? spec.name}</label>
        <span className="num">
          {auto && value === 0 ? <span className="auto">Auto</span> : null}
          <input
            id={id} inputMode="decimal" value={text} aria-describedby={`${id}-h`}
            onChange={(e) => { setText(e.target.value); const v = Number(e.target.value.replace(",", ".")); if (e.target.value !== "" && Number.isFinite(v)) onChange(v); }}
            onBlur={() => setText(String(value))}
          />
          <small>{spec.unit ?? ""}</small>
        </span>
      </div>
      <input
        type="range" min={min} max={max} step={stepOf(spec)} value={Math.min(value, max)} aria-label={LABELS[spec.name] ?? spec.name}
        style={{ ["--p" as string]: `${pct}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <p className="help" id={`${id}-h`}>{help}</p>
    </div>
  );
}

export function Workshop() {
  const [box, setBox] = useState(TEMPLATES[0].id);
  const [values, setValues] = useState<Values>(() => defaults(TEMPLATES[0]));
  const [sheet, setSheet] = useState("none");
  const [ready, setReady] = useState(false);
  const [vs, setVs] = useState<ViewerState>({ u: 0, steps: 1, playing: false, label: "", stepText: "" });
  const [moved, setMoved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [viewerReady, setViewerReady] = useState(false);
  const [tab, setTab] = useState<"box" | "size" | "checks" | "files">("box");
  const host = useRef<HTMLDivElement>(null);
  const viewer = useRef<FoldViewer | null>(null);
  const lastGood = useRef<Pattern | null>(null);
  const shownBox = useRef<string>("");

  const template = TEMPLATES.find((t) => t.id === box)!;
  const result = useMemo(() => build(box, values, sheet), [box, values, sheet]);
  if (result.pattern) lastGood.current = result.pattern;
  const pattern = result.pattern ?? lastGood.current;
  const report = result.report;

  const thumbs = useMemo(() => Object.fromEntries(TEMPLATES.map((t) => [t.id, build(t.id, defaults(t), "none").pattern!])), []);

  // URL -> state, once
  useEffect(() => {
    const s = readUrl();
    setBox(s.box);
    setValues(s.values);
    setSheet(s.sheet);
    setReady(true);
  }, []);

  // state -> URL
  useEffect(() => {
    if (!ready) return;
    const id = setTimeout(() => {
      const t = TEMPLATES.find((x) => x.id === box)!;
      const q = new URLSearchParams({ box });
      for (const s of [...t.params, ...COMMON_PARAMS]) if (String(values[s.name]) !== String(s.default)) q.set(s.name, String(values[s.name]));
      if (sheet !== "none") q.set("sheet", sheet);
      window.history.replaceState(null, "", `?${q}`);
    }, 250);
    return () => clearTimeout(id);
  }, [box, values, sheet, ready]);

  // viewer
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let alive = true;
    (async () => {
      const { FoldViewer } = await import("@/lib/viewer");
      if (!alive) return;
      const v = new FoldViewer(el, { padTop: 96, padBottom: 120, widthShare: 0.8, shadow: 0.3 });
      const small = window.matchMedia("(max-width: 900px)");
      const pads = () => (small.matches ? v.setPadding(84, 76) : v.setPadding(96, 120));
      pads();
      small.addEventListener("change", pads);
      v.onState = (s) => setVs(s);
      v.renderer.domElement.addEventListener("pointerdown", () => setMoved(true));
      viewer.current = v;
      v.start();
      setViewerReady(true);
    })();
    return () => { alive = false; viewer.current?.dispose(); viewer.current = null; };
  }, []);

  // pattern -> viewer
  useEffect(() => {
    const v = viewer.current;
    if (!v || !pattern || !ready) return;
    const fresh = shownBox.current !== box;
    v.setPattern(pattern, !fresh);
    if (fresh) {
      shownBox.current = box;
      setMoved(false);
      window.setTimeout(() => v.setPlaying(true), 450);
    }
  }, [pattern, box, ready, viewerReady]);

  const setValue = useCallback((name: string, v: number | string) => setValues((cur) => ({ ...cur, [name]: v })), []);
  const choose = (id: string) => {
    if (id === box) return;
    const t = TEMPLATES.find((x) => x.id === id)!;
    const next = defaults(t);
    next.finish = values.finish;
    next.thickness = values.thickness;
    setBox(id);
    setValues(next);
  };

  const v = viewer.current;
  const slug = pattern ? slugify(pattern.name) : "box";
  const errors = report?.issues.filter((i) => i.severity === "error") ?? [];
  const warnings = report?.issues.filter((i) => i.severity !== "error") ?? [];
  const piece = report?.measurements.pieces[0];
  const caption = pattern?.view?.caption ?? (piece ? `Inside ${piece.inside.map((x) => Math.round(x)).join(" × ")} mm` : "");
  const sizeParams = template.params;
  const thickness = COMMON_PARAMS.find((p) => p.name === "thickness")!;

  return (
    <div className="ws">
      <header className="ws-top"><Nav current="workshop" /></header>
      <div className="ws-body" data-tab={tab}>
        <div className="ws-tabs" role="tablist" aria-label="Workshop panels">
          {([["box", "Box"], ["size", "Size"], ["checks", "Checks"], ["files", "Files"]] as const).map(([id, name]) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
              {id === "checks" && report ? <span className={`tab-dot${report.ok ? "" : " bad"}`} aria-hidden="true" /> : null}
              {name}
              {id === "checks" && report && !report.ok ? <span className="sr-only"> (problems to fix)</span> : null}
            </button>
          ))}
        </div>
        <aside className="ws-side" aria-label="Box settings">
          <section className="ws-sec" data-tab="box">
          <h2 id="pick-box">Box</h2>
          <div className="picker" role="radiogroup" aria-labelledby="pick-box">
            {TEMPLATES.map((t) => (
              <button key={t.id} role="radio" aria-checked={t.id === box} className="pick" onClick={() => choose(t.id)}>
                <span className="thumb"><DielineArt pattern={thumbs[t.id]} stroke={2.2} fill="#efe3d3" label="" /></span>
                <span><b>{SHORT[t.id].name}</b><span>{SHORT[t.id].line}</span></span>
              </button>
            ))}
          </div>
          </section>

          <section className="ws-sec" data-tab="size">
          <h2>Size</h2>
          {sizeParams.map((s) => (
            <Field key={`${box}-${s.name}`} spec={s} value={Number(values[s.name])} onChange={(x) => setValue(s.name, x)} />
          ))}

          <h2 id="board">Board</h2>
          <div className="swatches" role="radiogroup" aria-labelledby="board">
            {FINISHES.map(([id, name, color]) => (
              <button key={id} role="radio" aria-checked={values.finish === id} className="swatch" onClick={() => setValue("finish", id)}>
                <i style={{ background: color }} />{name}
              </button>
            ))}
          </div>
          <Field spec={thickness} value={Number(values.thickness)} onChange={(x) => setValue("thickness", x)} />

          <h2><label htmlFor="sheet">Sheet</label></h2>
          <select id="sheet" value={sheet} onChange={(e) => setSheet(e.target.value)}>
            {SHEET_OPTIONS.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
          <p className="help" style={{ fontSize: 12.5, color: "var(--muted)", margin: "6px 0 0" }}>The checker warns when the dieline does not fit the sheet you cut from.</p>
          </section>
        </aside>

        <section className="ws-stage mat" aria-label="3D preview">
          <div className="stage" ref={host} />
          <div className="ws-head">
            <div>
              <h1>{pattern?.name ?? template.name}</h1>
              <p>{caption}{pattern ? `, ${pattern.material.thickness} mm ${pattern.material.finish} board` : ""}</p>
            </div>
            {report ? (
              <a className={`badge${report.ok ? "" : " bad"}`} href="#checks" onClick={() => setTab("checks")}>
                <span className="dot" />
                {report.ok ? `Folds correctly, ${report.checks.length} checks passed` : `${errors.length} ${errors.length === 1 ? "problem" : "problems"} to fix`}
              </a>
            ) : null}
          </div>
          {result.errors.length ? <div className="stage-error" role="alert">{result.errors.join(" ")}</div> : null}
          {moved ? <button className="recenter" onClick={() => { v?.recenter(); setMoved(false); }}>Reset view</button> : null}
          <div className="dock">
            <button className="play" aria-label={vs.playing ? "Pause" : "Play"} onClick={() => v?.setPlaying(!v.playing)}>
              {vs.playing
                ? <svg viewBox="0 0 16 16"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" /></svg>
                : <svg viewBox="0 0 16 16"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor" /></svg>}
            </button>
            <div>
              <div className="meta"><b>{vs.stepText}</b><span>{vs.label}</span></div>
              <input
                type="range" min={0} max={vs.steps} step={0.001} value={vs.u} aria-label="Fold progress"
                style={{ ["--p" as string]: `${(vs.u / Math.max(1, vs.steps)) * 100}%` }}
                onChange={(e) => v?.setU(Number(e.target.value))}
              />
            </div>
            <div className="seg">
              <button onClick={() => v?.setU(0)}>Flat</button>
              <button onClick={() => v?.setU(Infinity)}>Folded</button>
            </div>
          </div>
          <span className="hint-orbit">Drag to turn, scroll to zoom</span>
        </section>

        <aside className="ws-out" aria-label="Checks and files">
          <div className="ws-sec" data-tab="checks">
            <h2 id="checks">Checks</h2>
            {report ? (
              <>
                <div className={`verdict-line${report.ok ? "" : " bad"}`}><span className="dot" />{report.ok ? "Ready to cut" : "Not ready yet"}</div>
                <ul className="checks">
                  {[...errors, ...warnings].map((i, k) => (
                    <li key={`i${k}`} className={i.severity === "error" ? "fail" : "warn"}>
                      <span className="m">{i.severity === "error" ? "✕" : "!"}</span>
                      <span>{i.message}{i.fix ? <span className="fix">Fix: {i.fix}</span> : null}</span>
                    </li>
                  ))}
                </ul>
                <details className="more" open={!report.ok}>
                  <summary>All {report.checks.length} checks</summary>
                  <ul className="checks">
                    {report.checks.map((c) => (
                      <li key={c.name} className={c.passed ? "" : "fail"}>
                        <span className="m">{c.passed ? "✓" : "✕"}</span>
                        <span>{c.name}<span className="d">{c.detail}</span></span>
                      </li>
                    ))}
                  </ul>
                </details>
              </>
            ) : <p className="help">Fix the size above to run the checks.</p>}
          </div>

          <div className="ws-sec" data-tab="files">
            <h2>Dieline</h2>
            {pattern ? (
              <div className="dieline-box"><DielineArt pattern={pattern} cut="#16211c" fold="#2563eb" fill="#f7efe4" stroke={1} /></div>
            ) : null}
            {report ? (
              <p className="dieline-meta">
                Sheet {Math.round(report.measurements.sheet.width)} × {Math.round(report.measurements.sheet.height)} mm, cut {Math.round(report.measurements.cutLength)} mm, fold {Math.round(report.measurements.creaseLength)} mm
              </p>
            ) : null}
            <div className="legend"><span><i />Cut</span><span><i className="fold" />Fold</span></div>
          </div>

          <div className="ws-sec" data-tab="files">
            <h2>Download</h2>
            <div className="downloads">
              <button className="dl primary" disabled={!pattern} onClick={() => pattern && download(`${slug}.svg`, toSvg(pattern, { profile: "print" }), "image/svg+xml")}>
                <b>Printable dieline (SVG)</b><span>Cut, fold and glue marks with labels, to print and cut by hand</span>
              </button>
              <button className="dl" disabled={!pattern} onClick={() => pattern && download(`${slug}-cricut.svg`, toSvg(pattern, { profile: "cricut" }), "image/svg+xml")}>
                <b>Cricut / Silhouette</b><span>SVG, cut and score</span>
              </button>
              <button className="dl" disabled={!pattern} onClick={() => pattern && download(`${slug}-laser.svg`, toSvg(pattern, { profile: "laser" }), "image/svg+xml")}>
                <b>Laser</b><span>SVG, red cut, blue score</span>
              </button>
              <button className="dl" disabled={!pattern} onClick={() => pattern && download(`${slug}.dxf`, toDxf(pattern), "application/dxf")}>
                <b>DXF</b><span>LightBurn, CAD</span>
              </button>
              <button className="dl" disabled={!pattern} onClick={() => pattern && download(`${slug}.json`, JSON.stringify(pattern, null, 2), "application/json")}>
                <b>Pattern JSON</b><span>For the CLI or your AI</span>
              </button>
            </div>
            <button className="share" onClick={async () => { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1600); }}>
              {copied ? "Link copied" : "Copy a link to this box"}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
