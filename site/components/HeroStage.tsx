"use client";
import { useEffect, useRef, useState } from "react";
import { build, SHORT } from "@/lib/engine";

const SHOWCASE: { id: string; params: Record<string, number | string> }[] = [
  { id: "reverse-tuck-end", params: { length: 60, width: 40, height: 100, finish: "kraft" } },
  { id: "drawer", params: { length: 110, width: 70, height: 30, open: 45, finish: "white" } },
  { id: "prism", params: { sides: 6, diameter: 70, height: 90, finish: "kraft" } },
  { id: "telescope", params: { length: 120, width: 120, height: 60, finish: "black" } },
];

export function HeroStage() {
  const host = useRef<HTMLDivElement>(null);
  const [caption, setCaption] = useState({ name: SHORT[SHOWCASE[0].id].name, label: "Cut out, printed side down", share: 0 });

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let alive = true;
    let viewer: import("@/lib/viewer").FoldViewer | null = null;
    const timers: number[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    (async () => {
      const { FoldViewer } = await import("@/lib/viewer");
      if (!alive) return;
      const v = new FoldViewer(el, { interactive: false, idleSpin: !reduced, padTop: 40, padBottom: 70, widthShare: 0.78, shadow: 0.3, speed: 1 / 0.85 });
      viewer = v;
      let current = 0;
      v.onState = (s) => alive && setCaption({ name: SHORT[SHOWCASE[current].id].name, label: s.label, share: s.u / s.steps });
      const load = (i: number) => {
        current = i;
        const b = build(SHOWCASE[i].id, SHOWCASE[i].params, "none");
        if (b.pattern) v.setPattern(b.pattern);
      };
      if (reduced) {
        load(0);
        v.setU(Infinity);
        v.snapCamera();
        v.renderOnce();
        return;
      }
      v.start();
      let i = 0;
      while (alive) {
        load(i);
        await wait(900);
        if (!alive) break;
        await new Promise<void>((r) => { v.onFinish = r; v.setPlaying(true); });
        await wait(3200);
        if (!alive) break;
        await new Promise<void>((r) => { v.onFinish = r; v.animateTo(0); });
        await wait(250);
        i = (i + 1) % SHOWCASE.length;
      }
    })();

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      viewer?.dispose();
    };
  }, []);

  return (
    <div className="stage-wrap">
      <div className="stage" ref={host} aria-hidden="true" />
      <p className="stage-caption" aria-live="off">
        <strong>{caption.name}</strong>
        <span className="bar"><i style={{ width: `${Math.round(caption.share * 100)}%` }} /></span>
        <span>{caption.label}</span>
      </p>
    </div>
  );
}
