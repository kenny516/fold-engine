"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { TEMPLATES, SHORT, build, defaults } from "@/lib/engine";
import { DielineArt } from "./DielineArt";

export function Gallery() {
  const items = useMemo(
    () => TEMPLATES.map((t) => ({ t, pattern: build(t.id, defaults(t), "none").pattern! })),
    [],
  );
  const [shots, setShots] = useState<Record<string, string>>({});
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;
    let started = false;
    const io = new IntersectionObserver(async (entries) => {
      if (started || !entries.some((e) => e.isIntersecting)) return;
      started = true;
      io.disconnect();
      const { FoldViewer } = await import("@/lib/viewer");
      const host = document.createElement("div");
      const v = new FoldViewer(host, { interactive: false, size: [560, 440], pixelRatio: Math.min(2, window.devicePixelRatio), padTop: 36, padBottom: 36, widthShare: 0.86, shadow: 0.13 });
      for (const { t, pattern } of items) {
        if (!alive) break;
        try {
          const url = v.snapshot(pattern);
          setShots((s) => ({ ...s, [t.id]: url }));
        } catch (err) {
          console.error("snapshot failed", t.id, err);
        }
        await new Promise((r) => setTimeout(r, 30));
      }
      v.dispose();
    }, { rootMargin: "400px" });
    io.observe(el);
    return () => { alive = false; io.disconnect(); };
  }, [items]);

  return (
    <>
      <div className="gallery" ref={ref}>
        {items.map(({ t, pattern }) => (
          <a key={t.id} className="box-card" href={`/workshop?box=${t.id}`}>
            <div className="art">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shots[t.id] ?? undefined} alt="" className={shots[t.id] ? "ready" : ""} />
              <div className="flat"><DielineArt pattern={pattern} label={`Dieline of the ${SHORT[t.id].name.toLowerCase()}`} /></div>
            </div>
            <h3>{SHORT[t.id].name}</h3>
            <p>{SHORT[t.id].line}</p>
            <span className="open">Open in the workshop</span>
          </a>
        ))}
        <a className="mat cta-card" href="/workshop">
          <b>Your size, your board.</b>
          <span>Set the inside size and board thickness, then watch the box fold before you cut anything.</span>
          <span className="btn btn-kraft">Open the workshop</span>
        </a>
      </div>
      <p className="gallery-note">Hover a box to see its flat dieline: magenta lines are cuts, blue dashes are folds.</p>
    </>
  );
}
