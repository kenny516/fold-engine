"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { TEMPLATES, COMMON_PARAMS, SHORT, build, defaults, slugify, toSvg, toDxf, stepGuide, FLAT_INSTRUCTION, type ParamSpec, type Values, type Pattern } from "@/lib/engine";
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
type Format = "print" | "cricut" | "laser" | "dxf";
const FORMATS: { id: Format; name: string; ext: string; line: string }[] = [
  { id: "print", name: "Print", ext: "SVG to print", line: "Cut, fold and glue marks with panel names. Print it, then cut by hand." },
  { id: "cricut", name: "Cricut", ext: "Cricut SVG", line: "Cut and score lines only, for Cricut Design Space or Silhouette Studio." },
  { id: "laser", name: "Laser", ext: "laser SVG", line: "Red cuts and blue scores, hairline strokes, for LightBurn or a laser shop." },
  { id: "dxf", name: "DXF", ext: "DXF", line: "R12 DXF with cut and fold layers, for CAD and most cutting software." },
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

export function Workshop({ switcher }: { switcher?: ReactNode } = {}) {
  const [box, setBox] = useState(TEMPLATES[0].id);
  const [values, setValues] = useState<Values>(() => defaults(TEMPLATES[0]));
  const [sheet, setSheet] = useState("none");
  const [ready, setReady] = useState(false);
  const [vs, setVs] = useState<ViewerState>({ u: 0, steps: 1, playing: false, label: "", stepText: "" });
  const [moved, setMoved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [viewerReady, setViewerReady] = useState(false);
  const [tab, setTab] = useState<"box" | "size" | "files">("box");
  const [format, setFormat] = useState<Format>("print");
  const [mode, setMode] = useState<"play" | "steps">("play");
  const [step, setStep] = useState(0);
  const host = useRef<HTMLDivElement>(null);
  const viewer = useRef<FoldViewer | null>(null);
  const lastGood = useRef<Pattern | null>(null);
  const padsRef = useRef<() => void>(() => {});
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
      const pads = () => {
        const steps = document.querySelector(".ws-stage")?.getAttribute("data-mode") === "steps";
        if (small.matches) v.setPadding(64, steps ? 170 : 76); else v.setPadding(96, steps ? 230 : 120);
      };
      padsRef.current = pads;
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
      if (mode === "steps") { setStep(0); v.showStep(0, [], false); }
      else window.setTimeout(() => v.setPlaying(true), 450);
    } else if (mode === "steps") {
      const n = Math.min(step, pattern.steps.length);
      v.showStep(n, n > 0 ? stepGuide(pattern)[n - 1].moving : [], false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pattern, box, ready, viewerReady]);

  // step by step
  const guide = useMemo(() => (pattern ? stepGuide(pattern) : []), [pattern]);
  const total = guide.length;
  const goStep = (n: number, animate = true) => {
    const vv = viewer.current;
    const k = Math.max(0, Math.min(total, n));
    setStep(k);
    setMoved(false);
    vv?.showStep(k, k > 0 ? guide[k - 1].moving : [], animate && k === step + 1);
  };
  const switchMode = (m: "play" | "steps") => {
    if (m === mode) return;
    setMode(m);
    const vv = viewer.current;
    if (!vv) return;
    vv.setStepMode(m === "steps");
    if (m === "steps") {
      const k = Math.max(0, Math.min(total, Math.round(vs.u)));
      setStep(k);
      vv.showStep(k, k > 0 ? guide[k - 1]?.moving ?? [] : [], false);
    }
  };
  useEffect(() => { padsRef.current(); }, [mode]);
  useEffect(() => {
    if (mode !== "steps") return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input, select, textarea")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); goStep(step + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goStep(step - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const g = step > 0 ? guide[step - 1] : null;

  // panels that a failed check names are painted red on the box
  useEffect(() => {
    const v = viewer.current;
    if (!v || !result.pattern) return;
    v.setHighlight((result.report?.issues ?? []).filter((i) => i.severity === "error").flatMap((i) => i.panels ?? []));
  }, [result, viewerReady]);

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
  const fmt = FORMATS.find((f) => f.id === format)!;
  const preview = pattern ? toSvg(pattern, { profile: format === "dxf" ? "laser" : format }).replace(/^<\?xml[^>]*>/, "").replace(/ width="[^"]*mm" height="[^"]*mm"/, "") : "";
  const save = () => {
    if (!pattern) return;
    if (format === "dxf") download(`${slug}.dxf`, toDxf(pattern), "application/dxf");
    else download(`${slug}${format === "print" ? "" : `-${format}`}.svg`, toSvg(pattern, { profile: format }), "image/svg+xml");
  };

  return (
    <div className="ws">
      <header className="ws-top"><Nav current="workshop" /></header>
      <div className="ws-body" data-tab={tab}>
        <div className="ws-tabs" role="tablist" aria-label="Workshop panels">
          {([["box", "Box"], ["size", "Size"], ["files", "Files"]] as const).map(([id, name]) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{name}</button>
          ))}
        </div>
        <aside className="ws-side" aria-label="Box settings">
          {switcher}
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
            <h2>Inside size</h2>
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
            <h2><label htmlFor="sheet">Sheet you cut from</label></h2>
            <select id="sheet" value={sheet} onChange={(e) => setSheet(e.target.value)}>
              {SHEET_OPTIONS.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
            </select>
          </section>
        </aside>

        <section className="ws-stage mat" aria-label="3D preview" data-mode={mode}>
          <div className="stage" ref={host} />
          <div className="ws-head">
            <h1>{SHORT[box].name}</h1>
            <p>{caption}{pattern ? `, ${pattern.material.thickness} mm ${pattern.material.finish} board` : ""}</p>
            {errors.length ? (
              <div className="problems" role="status">
                {errors.slice(0, 2).map((e, k) => (
                  <p key={k}>{e.message} <span>{e.fix}</span></p>
                ))}
                {errors.length > 2 ? <p><span>{errors.length - 2} more in Files.</span></p> : null}
                {errors.some((e) => e.panels?.length) ? <p className="hl-note">The panels to fix are red on the box.</p> : null}
              </div>
            ) : null}
          </div>
          {result.errors.length ? <div className="stage-error" role="alert">{result.errors.join(" ")}</div> : null}
          <div className="ws-mode" role="group" aria-label="View">
            <button aria-pressed={mode === "play"} onClick={() => switchMode("play")}>Animation</button>
            <button aria-pressed={mode === "steps"} onClick={() => switchMode("steps")}>Step by step</button>
          </div>
          {moved ? <button className="recenter" onClick={() => { v?.recenter(); setMoved(false); }}>Reset view</button> : null}
          {mode === "steps" ? (
            <div className="dock guide" aria-live="polite">
              <div className="g-top">
                <span>{step === 0 ? `Before you start · ${total} steps` : `Step ${step} of ${total}`}</span>
                {step > 0 ? <button onClick={() => goStep(step, true)} className="g-replay">Replay step</button> : null}
              </div>
              <p className="g-title">{g ? g.title : "Cut it out"}</p>
              <ul className="g-actions">{(g ? g.actions : [FLAT_INSTRUCTION]).map((a, k) => <li key={k}>{a}</li>)}</ul>
              <div className="g-foot">
                <div className="g-dots">
                  {Array.from({ length: total + 1 }, (_, i) => (
                    <button key={i} aria-label={i === 0 ? "Start" : `Step ${i}`} className={i < step ? "done" : i === step ? "now" : ""} onClick={() => goStep(i, i === step + 1)} />
                  ))}
                </div>
                <button className="g-back" disabled={step === 0} onClick={() => goStep(step - 1)}>Back</button>
                <button className="g-next" disabled={step === total} onClick={() => goStep(step + 1)}>{step === 0 ? "Start" : step === total ? "Done" : "Next"}</button>
              </div>
            </div>
          ) : (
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
          )}
        </section>

        <aside className="ws-out" aria-label="Cut files">
          <section className="ws-sec" data-tab="files">
            <h2 id="fmt">Cut file</h2>
            <div className="formats" role="radiogroup" aria-labelledby="fmt">
              {FORMATS.map((f) => (
                <button key={f.id} role="radio" aria-checked={format === f.id} onClick={() => setFormat(f.id)}>{f.name}</button>
              ))}
            </div>
            <p className="fmt-line">{fmt.line}</p>
            <div className={`sheet-preview fmt-${format}`} dangerouslySetInnerHTML={{ __html: preview }} />
            {report ? (
              <p className="sheet-meta">
                {Math.round(report.measurements.sheet.width)} × {Math.round(report.measurements.sheet.height)} mm layout, {Math.round(report.measurements.cutLength / 10)} cm of cuts, {Math.round(report.measurements.creaseLength / 10)} cm of folds
              </p>
            ) : null}
            <button className="save" disabled={!pattern} onClick={save}>
              {errors.length ? `Download anyway (${fmt.ext})` : `Download ${fmt.ext}`}
            </button>
            {errors.length ? <p className="save-warn">This box will not close properly until the problems above are fixed.</p> : null}
            <div className="minor">
              <button disabled={!pattern} onClick={() => pattern && download(`${slug}.json`, JSON.stringify(pattern, null, 2), "application/json")}>Pattern JSON</button>
              <button onClick={async () => { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1600); }}>
                {copied ? "Link copied" : "Copy link"}
              </button>
            </div>
          </section>

          <section className="ws-sec" data-tab="files">
            <h2 id="checks">What the engine checked</h2>
            {report ? (
              <ul className="checks">
                {[...errors, ...warnings].map((i, k) => (
                  <li key={`i${k}`} className={i.severity === "error" ? "fail" : "warn"}>
                    <span className="m" aria-hidden="true">{i.severity === "error" ? "✕" : "!"}</span>
                    <span>{i.message}{i.fix ? <span className="fix">{i.fix}</span> : null}</span>
                  </li>
                ))}
                {report.checks.map((c) => (
                  <li key={c.name} className={c.passed ? "" : "fail"}>
                    <span className="m" aria-hidden="true">{c.passed ? "✓" : "✕"}</span>
                    <span>{c.name}<span className="d">{c.detail}</span></span>
                  </li>
                ))}
              </ul>
            ) : <p className="fmt-line">Fix the size to run the checks.</p>}
          </section>
        </aside>
      </div>
    </div>
  );
}
