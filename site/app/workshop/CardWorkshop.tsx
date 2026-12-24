"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { toSvg, toDxf, slugify, type Pattern } from "@/lib/engine";
import {
  buildCardSafe, cardFromQuery, cardToQuery, presetSpec, kindOf, newPart, clone, CARD_PICKS, CARD_DEFAULTS,
  ROOF_NAMES, SHAPE_NAMES, WINDOW_SHAPES, PAPERS, INKS, V_COLORS, partColor, type CardSpec, type ElementSpec, type StepSpec, type VFoldSpec,
} from "@/lib/cards";
import type { CardViewer, CardViewerState } from "@/lib/card-viewer";
import { DielineArt } from "@/components/DielineArt";
import { Nav } from "@/components/Nav";
import "./cards.css";

const MIN_OPEN = 2;
const SHEET_OPTIONS: [string, string][] = [
  ["none", "Any size"], ["A4", "A4"], ["A3", "A3"], ["letter", "US Letter"], ["tabloid", "Tabloid"],
  ["cricut-12x12", "Cricut mat 12 × 12 in"], ["cricut-12x24", "Cricut mat 12 × 24 in"],
];
type Format = "print" | "cricut" | "laser" | "dxf";
const FORMATS: { id: Format; name: string; ext: string; line: string }[] = [
  { id: "print", name: "Print", ext: "SVG to print", line: "Cut, fold and glue marks. Print it on cardstock, then cut by hand." },
  { id: "cricut", name: "Cricut", ext: "Cricut SVG", line: "Cut and score lines only, for Cricut Design Space or Silhouette Studio." },
  { id: "laser", name: "Laser", ext: "laser SVG", line: "Red cuts and blue scores, hairline strokes, for LightBurn or a laser shop." },
  { id: "dxf", name: "DXF", ext: "DXF", line: "R12 DXF with cut and fold layers, for CAD and most cutting software." },
];

function download(name: string, text: string, type: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function Num({ id, label, value, min, max, step = 1, unit = "mm", help, auto, onChange }: {
  id: string; label: string; value: number; min: number; max: number; step?: number; unit?: string; help?: string; auto?: boolean; onChange: (v: number) => void;
}) {
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]);
  const pct = Math.max(0, Math.min(100, ((Math.min(value, max) - min) / (max - min)) * 100));
  return (
    <div className="field">
      <div className="row">
        <label htmlFor={id}>{label}</label>
        <span className="num">
          {auto && value === 0 ? <span className="auto">Auto</span> : null}
          <input
            id={id} inputMode="decimal" value={text} aria-describedby={help ? `${id}-h` : undefined}
            onChange={(e) => { setText(e.target.value); const v = Number(e.target.value.replace(",", ".")); if (e.target.value !== "" && Number.isFinite(v)) onChange(v); }}
            onBlur={() => setText(String(value))}
          />
          <small>{unit}</small>
        </span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={Math.max(min, Math.min(value, max))} aria-label={label}
        style={{ ["--p" as string]: `${pct}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      {help ? <p className="help" id={`${id}-h`}>{help}</p> : null}
    </div>
  );
}

function Chips<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="chip-row">
      <span className="chip-label">{label}</span>
      <div className="chips" role="radiogroup" aria-label={label}>
        {options.map(([id, name]) => (
          <button key={id} role="radio" aria-checked={value === id} onClick={() => onChange(id)}>{name}</button>
        ))}
      </div>
    </div>
  );
}

function StepEditor({ e, i, W, D, set }: { e: StepSpec; i: number; W: number; D: number; set: (p: Partial<StepSpec>) => void }) {
  const win = e.windows ?? { rows: 0, cols: 0 };
  return (
    <>
      <Num id={`p${i}-x`} label="From the left edge" value={e.x} min={0} max={W} step={0.5} onChange={(x) => set({ x })} help="Where the block starts along the centre fold." />
      <Num id={`p${i}-w`} label="Width" value={e.width} min={6} max={Math.max(20, W - 10)} step={0.5} onChange={(width) => set({ width })} />
      <Num id={`p${i}-d`} label="Stands out" value={e.depth} min={4} max={Math.max(20, D - 10)} step={0.5} onChange={(depth) => set({ depth })} help="How far the front face stands out from the back page." />
      <Num id={`p${i}-h`} label="Front height" value={e.height} min={6} max={Math.max(20, D - 10)} step={0.5} onChange={(height) => set({ height })} />
      <Chips label="Roof" value={e.roof ?? "flat"} options={ROOF_NAMES} onChange={(roof) => set({ roof, roofHeight: 0 })} />
      {e.roof && e.roof !== "flat" ? (
        <Num id={`p${i}-rh`} label="Roof height" value={e.roofHeight ?? 0} min={0} max={40} step={0.5} auto onChange={(roofHeight) => set({ roofHeight })} help="0 picks a height that suits the block." />
      ) : null}
      <div className="pair">
        <Num id={`p${i}-wr`} label="Window rows" value={win.rows} min={0} max={8} unit="" onChange={(rows) => set({ windows: { ...win, rows: Math.round(rows) } })} />
        <Num id={`p${i}-wc`} label="Columns" value={win.cols} min={0} max={6} unit="" onChange={(cols) => set({ windows: { ...win, cols: Math.round(cols) } })} />
      </div>
      {win.rows > 0 && win.cols > 0 ? (
        <Chips label="Windows" value={win.shape ?? "square"} options={WINDOW_SHAPES} onChange={(shape) => set({ windows: { ...win, shape } })} />
      ) : null}
      <label className="toggle">
        <input type="checkbox" checked={!!e.door} onChange={(ev) => set({ door: ev.target.checked })} />
        <span>Door at the bottom</span>
      </label>
    </>
  );
}

function VFoldEditor({ e, i, W, D, set }: { e: VFoldSpec; i: number; W: number; D: number; set: (p: Partial<VFoldSpec>) => void }) {
  return (
    <>
      <Chips label="Shape" value={e.shape ?? "rect"} options={SHAPE_NAMES} onChange={(shape) => set({ shape })} />
      <Num id={`p${i}-at`} label="Place along the fold" value={e.at} min={10} max={W} step={0.5} onChange={(at) => set({ at })} help="Tall pieces go far along the fold, small ones near the front." />
      <Num id={`p${i}-w`} label="Width" value={e.width} min={10} max={Math.round(D * 1.8)} step={0.5} onChange={(width) => set({ width })} />
      <Num id={`p${i}-h`} label="Height" value={e.height} min={8} max={W} step={0.5} onChange={(height) => set({ height })} />
      <Num id={`p${i}-a`} label="Glue angle" value={e.angle ?? 45} min={15} max={80} unit="°" onChange={(angle) => set({ angle })} help="Give layered pieces the same angle so they never collide." />
      <div className="field">
        <div className="row"><span className="lbl">Colour</span></div>
        <div className="inks" role="radiogroup" aria-label="Colour">
          {INKS.map((c) => (
            <button key={c} role="radio" aria-checked={(e.color ?? V_COLORS[e.shape ?? "rect"]) === c} aria-label={c} style={{ background: c }} onClick={() => set({ color: c })} />
          ))}
        </div>
      </div>
    </>
  );
}

export function CardWorkshop({ switcher }: { switcher?: ReactNode }) {
  const [preset, setPreset] = useState("old-town");
  const [spec, setSpec] = useState<CardSpec>(() => presetSpec("old-town"));
  const [sheet, setSheet] = useState("none");
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(0);
  const [vs, setVs] = useState<CardViewerState>({ angle: MIN_OPEN, display: 90, playing: false });
  const [moved, setMoved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [viewerReady, setViewerReady] = useState(false);
  const [tab, setTab] = useState<"card" | "parts" | "files">("card");
  const [format, setFormat] = useState<Format>("print");
  const [shots, setShots] = useState<Record<string, string>>({});
  const host = useRef<HTMLDivElement>(null);
  const viewer = useRef<CardViewer | null>(null);
  const lastGood = useRef<Pattern | null>(null);
  const shownPreset = useRef("");

  const result = useMemo(() => buildCardSafe(spec, sheet), [spec, sheet]);
  if (result.pattern) lastGood.current = result.pattern;
  const pattern = result.pattern ?? lastGood.current;
  const report = result.report;
  const thumbs = useMemo(() => Object.fromEntries(CARD_PICKS.map((c) => [c.id, buildCardSafe(presetSpec(c.id), "none").pattern!])), []);

  // URL -> state, once
  useEffect(() => {
    const s = cardFromQuery(new URLSearchParams(window.location.search));
    setPreset(s.preset);
    setSpec(s.spec);
    setSheet(s.sheet);
    setReady(true);
  }, []);

  // state -> URL
  useEffect(() => {
    if (!ready) return;
    const id = setTimeout(() => window.history.replaceState(null, "", cardToQuery(preset, spec, sheet)), 300);
    return () => clearTimeout(id);
  }, [preset, spec, sheet, ready]);

  // viewer
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let alive = true;
    (async () => {
      const { CardViewer } = await import("@/lib/card-viewer");
      if (!alive) return;
      const v = new CardViewer(el);
      const small = window.matchMedia("(max-width: 900px)");
      const pads = () => (small.matches ? v.setPadding(76, 76) : v.setPadding(104, 120));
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

  // 3D pictures of the starting cards for the picker
  useEffect(() => {
    let alive = true;
    (async () => {
      const { CardViewer } = await import("@/lib/card-viewer");
      await new Promise((r) => setTimeout(r, 900));
      if (!alive) return;
      const box = document.createElement("div");
      const v = new CardViewer(box, { interactive: false, size: [320, 240], pixelRatio: Math.min(2, window.devicePixelRatio), padTop: 10, padBottom: 10, widthShare: 0.92 });
      for (const c of CARD_PICKS) {
        if (!alive) break;
        try {
          const url = v.snapshot(thumbs[c.id]);
          setShots((s) => ({ ...s, [c.id]: url }));
        } catch (err) {
          console.error("card snapshot failed", c.id, err);
        }
        await new Promise((r) => setTimeout(r, 40));
      }
      v.dispose();
    })();
    return () => { alive = false; };
  }, [thumbs]);

  // card -> viewer
  useEffect(() => {
    const v = viewer.current;
    if (!v || !pattern || !ready) return;
    const fresh = shownPreset.current !== preset;
    v.setPattern(pattern, !fresh);
    if (fresh) {
      shownPreset.current = preset;
      setMoved(false);
      window.setTimeout(() => v.setPlaying(true), 450);
    }
  }, [pattern, preset, ready, viewerReady]);

  // parts that a failed check names are painted red
  useEffect(() => {
    const v = viewer.current;
    if (!v || !result.pattern) return;
    v.setHighlight((result.report?.issues ?? []).filter((i) => i.severity === "error").flatMap((i) => i.panels ?? []));
  }, [result, viewerReady]);

  const W = spec.card?.width ?? CARD_DEFAULTS.width;
  const D = spec.card?.depth ?? CARD_DEFAULTS.depth;
  const kind = kindOf(spec);
  const setCard = (p: Partial<NonNullable<CardSpec["card"]>>) => setSpec((s) => ({ ...s, card: { ...s.card, ...p } }));
  const setPart = (i: number, p: Partial<ElementSpec>) =>
    setSpec((s) => ({ ...s, elements: s.elements.map((e, k) => (k === i ? ({ ...e, ...p } as ElementSpec) : e)) }));
  const removePart = (i: number) => {
    setSpec((s) => ({ ...s, elements: s.elements.filter((_, k) => k !== i) }));
    setOpen((o) => (o === i ? -1 : o > i ? o - 1 : o));
  };
  const duplicatePart = (i: number) => {
    setSpec((s) => {
      const e = clone(s.elements[i]);
      if (e.type === "step") e.x = Math.min(W - 5 - e.width, e.x + e.width + 3);
      else e.at = Math.max(12, e.at - 24);
      e.label = `${s.elements[i].label ?? "Part"} copy`;
      const elements = [...s.elements];
      elements.splice(i + 1, 0, e);
      return { ...s, elements };
    });
    setOpen(i + 1);
  };
  const addPart = () => {
    setSpec((s) => ({ ...s, elements: [...s.elements, newPart(s)] }));
    setOpen(spec.elements.length);
  };
  const choose = (id: string) => {
    if (id === preset && JSON.stringify(spec) === JSON.stringify(presetSpec(id))) return;
    setPreset(id);
    setSpec(presetSpec(id));
    setOpen(0);
    shownPreset.current = "";
  };

  const v = viewer.current;
  const name = spec.name || "Pop-up card";
  const slug = slugify(name);
  const errors = report?.issues.filter((i) => i.severity === "error") ?? [];
  const warnings = report?.issues.filter((i) => i.severity !== "error") ?? [];
  const fmt = FORMATS.find((f) => f.id === format)!;
  const preview = pattern ? toSvg(pattern, { profile: format === "dxf" ? "laser" : format }).replace(/^<\?xml[^>]*>/, "").replace(/ width="[^"]*mm" height="[^"]*mm"/, "") : "";
  const save = () => {
    if (!pattern) return;
    if (format === "dxf") download(`${slug}.dxf`, toDxf(pattern), "application/dxf");
    else download(`${slug}${format === "print" ? "" : `-${format}`}.svg`, toSvg(pattern, { profile: format }), "image/svg+xml");
  };
  const display = vs.display;
  const openShare = (vs.angle - MIN_OPEN) / (display - MIN_OPEN);
  const stateText = openShare < 0.01 ? "Closed" : openShare > 0.99 ? (display === 90 ? "Open at 90°, like a stage" : "Open flat") : "Opening";
  const how = kind === "step"
    ? "Cut the solid lines, score the dashed folds, fold the card in half with the printed side inside, then push each block forward along its folds."
    : "Cut out the card and each piece, score the folds, fold each piece along its centre with the printed side out, fold its tabs under and glue them on the dotted marks with the card open flat.";

  return (
    <div className="ws cards">
      <header className="ws-top"><Nav current="workshop" /></header>
      <div className="ws-body" data-tab={tab}>
        <div className="ws-tabs" role="tablist" aria-label="Workshop panels">
          {([["card", "Card"], ["parts", "Parts"], ["files", "Files"]] as const).map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
        <aside className="ws-side" aria-label="Card settings">
          {switcher}
          <section className="ws-sec" data-tab="card">
            <h2 id="pick-card">Start from</h2>
            <div className="picker card-picker" role="radiogroup" aria-labelledby="pick-card">
              {CARD_PICKS.map((c) => (
                <button key={c.id} role="radio" aria-checked={c.id === preset} className="pick" onClick={() => choose(c.id)}>
                  <span className="thumb">
                    {shots[c.id]
                      // eslint-disable-next-line @next/next/no-img-element
                      ? <img src={shots[c.id]} alt="" />
                      : <DielineArt pattern={thumbs[c.id]} stroke={2.2} fill="#efe3d3" label="" />}
                  </span>
                  <span><b>{c.name}</b><span>{c.line}</span></span>
                </button>
              ))}
            </div>

            <h2>Card</h2>
            <div className="field">
              <div className="row">
                <label htmlFor="card-name">Name</label>
                <input id="card-name" className="text" value={spec.name ?? ""} maxLength={60} onChange={(e) => setSpec((s) => ({ ...s, name: e.target.value }))} />
              </div>
            </div>
            <Num id="card-w" label="Width" value={W} min={80} max={300} step={1} onChange={(width) => setCard({ width })} help="Length of the centre fold. 150 mm makes an A6 card." />
            <Num id="card-d" label="Page depth" value={D} min={50} max={210} step={1} onChange={(depth) => setCard({ depth })} help="From the fold to the edge of each page." />
            <h2 id="paper">Paper</h2>
            <div className="papers" role="radiogroup" aria-labelledby="paper">
              {PAPERS.map(([c, n]) => (
                <button key={c} role="radio" aria-checked={(spec.card?.color ?? CARD_DEFAULTS.color) === c} className="swatch" onClick={() => setCard({ color: c })}>
                  <i style={{ background: c }} />{n}
                </button>
              ))}
            </div>
            <Num id="card-t" label="Paper thickness" value={spec.card?.thickness ?? CARD_DEFAULTS.thickness} min={0.15} max={0.6} step={0.01} onChange={(thickness) => setCard({ thickness })} help="Cardstock is 0.25 to 0.35 mm." />
            <h2><label htmlFor="sheet">Sheet you cut from</label></h2>
            <select id="sheet" value={sheet} onChange={(e) => setSheet(e.target.value)}>
              {SHEET_OPTIONS.map(([id, n]) => <option key={id} value={id}>{n}</option>)}
            </select>
          </section>

          <section className="ws-sec" data-tab="parts">
            <h2>Parts</h2>
            <p className="parts-line">
              {kind === "step"
                ? "Blocks cut from the card itself. They stand up when the card is open at 90°."
                : "Pieces glued across the fold. They stand up when the card is open flat."}
            </p>
            <ol className="parts">
              {spec.elements.map((e, i) => {
                const errs = errors.filter((x) => x.message.includes(e.label ?? "\u0000"));
                return (
                  <li key={i} className={`part${open === i ? " open" : ""}${errs.length ? " bad" : ""}`}>
                    <button className="part-head" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                      <i style={{ background: partColor(e, spec) }} />
                      <b>{e.label || `Part ${i + 1}`}</b>
                      <span>{e.type === "step" ? `${e.width} × ${e.height} mm` : `${SHAPE_NAMES.find((s) => s[0] === e.shape)?.[1] ?? "Piece"}, ${e.height} mm`}</span>
                      <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
                    </button>
                    {open === i ? (
                      <div className="part-body">
                        <div className="field">
                          <div className="row">
                            <label htmlFor={`p${i}-label`}>Label</label>
                            <input id={`p${i}-label`} className="text" value={e.label ?? ""} maxLength={40} onChange={(ev) => setPart(i, { label: ev.target.value })} />
                          </div>
                        </div>
                        {e.type === "step"
                          ? <StepEditor e={e} i={i} W={W} D={D} set={(p) => setPart(i, p)} />
                          : <VFoldEditor e={e} i={i} W={W} D={D} set={(p) => setPart(i, p)} />}
                        <div className="part-actions">
                          <button onClick={() => duplicatePart(i)} disabled={spec.elements.length >= 24}>Duplicate</button>
                          <button onClick={() => removePart(i)} disabled={spec.elements.length <= 1}>Remove</button>
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ol>
            <button className="add-part" onClick={addPart} disabled={spec.elements.length >= 24}>
              {kind === "step" ? "Add a block" : "Add a piece"}
            </button>
          </section>
        </aside>

        <section className="ws-stage mat" aria-label="3D preview">
          <div className="stage" ref={host} />
          <div className="ws-head">
            <h1>{name}</h1>
            <p>{W} × {D} mm closed, {kind === "step" ? "cut from one sheet" : `${spec.elements.length} glued ${spec.elements.length > 1 ? "pieces" : "piece"}`}</p>
            {errors.length ? (
              <div className="problems" role="status">
                {errors.slice(0, 2).map((e, k) => (
                  <p key={k}>{e.message} <span>{e.fix}</span></p>
                ))}
                {errors.length > 2 ? <p><span>{errors.length - 2} more in Files.</span></p> : null}
                {errors.some((e) => e.panels?.length) ? <p className="hl-note">The parts to fix are red on the card.</p> : null}
              </div>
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
              <div className="meta"><b>{Math.round(vs.angle)}°</b><span>{stateText}</span></div>
              <input
                type="range" min={MIN_OPEN} max={display} step={0.1} value={vs.angle} aria-label="Opening angle"
                style={{ ["--p" as string]: `${openShare * 100}%` }}
                onChange={(e) => v?.setAngle(Number(e.target.value))}
              />
            </div>
            <div className="seg">
              <button onClick={() => v?.setAngle(MIN_OPEN)}>Closed</button>
              <button onClick={() => v?.setAngle(display)}>Open</button>
            </div>
          </div>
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
            {errors.length ? <p className="save-warn">This card will not open and close properly until the problems above are fixed.</p> : null}
            <div className="minor">
              <button onClick={() => download(`${slug}.card.json`, JSON.stringify(spec, null, 2), "application/json")}>Card JSON</button>
              <button onClick={async () => { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1600); }}>
                {copied ? "Link copied" : "Copy link"}
              </button>
            </div>
            <h2 className="how-title">How to make it</h2>
            <p className="how">{how}</p>
          </section>

          <section className="ws-sec" data-tab="files">
            <h2>What the engine checked</h2>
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
            ) : <p className="fmt-line">Fix the card to run the checks.</p>}
          </section>
        </aside>
      </div>
    </div>
  );
}
