"use client";

import { useEffect, useRef, useState } from "react";
import { STAGES } from "./MosqueScene";

/**
 * Hero 3D: a real project's structural model, built by my CAD-to-BIM engine from 2D structural drawings.
 * Name, client and location are withheld. A still is shown until WebGL is ready, and on weak devices.
 */
export default function MosqueVisual() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ dispose: () => void; replay: () => void } | null>(null);
  const [stage, setStage] = useState(-1);
  const [ready, setReady] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    let cancelled = false;
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    let gl = false;
    try { const t = document.createElement("canvas"); gl = !!(t.getContext("webgl2") || t.getContext("webgl")); } catch { gl = false; }
    const weak = (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2 || nav.connection?.saveData === true;
    if (!gl || weak) { setFallback(true); setStage(STAGES.length - 1); return; }
    const small = window.innerWidth < 768 || (nav.hardwareConcurrency ?? 8) <= 4;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    Promise.all([import("./MosqueScene"), fetch("/data/model/structure.json").then((r) => r.json())])
      .then(([mod, data]) => {
        if (cancelled) return;
        api.current = mod.startMosque(c, data, { reduced, small, onStage: setStage, onReady: () => setReady(true) });
      })
      .catch(() => { setFallback(true); setStage(STAGES.length - 1); });
    return () => { cancelled = true; api.current?.dispose(); api.current = null; };
  }, []);

  return (
    <div
      className="relative h-full w-full"
      role="img"
      aria-label="A real project's structural model, built automatically from its 2D structural drawings: foundations, ground beams, columns, floors, roofs and two minarets, 1,066 members in total. Project name and location are withheld."
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/model/structure-still.webp" alt="" aria-hidden="true" className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${ready && !fallback ? "opacity-0" : "opacity-100"}`} />
      <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 h-full w-full cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing ${ready ? "opacity-100" : "opacity-0"}`} />

      <div className="pointer-events-none absolute right-2 top-3 w-[12.5rem] rounded-lg border border-white/10 bg-[#0A1220]/75 p-3 backdrop-blur-sm sm:right-4 sm:top-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-onDark">Build sequence · real project</p>
        <ol className="mt-2 space-y-1">
          {STAGES.map((s, i) => (
            <li key={s.t} className={`flex items-baseline justify-between gap-2 text-[11.5px] transition-colors duration-300 ${i <= stage ? "text-white" : "text-white/35"}`}>
              <span className="flex items-center gap-1.5">
                <span aria-hidden className={`inline-block h-1.5 w-1.5 rounded-full ${i < stage ? "bg-accent-onDark" : i === stage ? "bg-[#E8C468]" : "bg-white/25"}`} />
                {s.t}
              </span>
              <span className="font-mono text-[10px] text-white/45">{s.z}</span>
            </li>
          ))}
        </ol>
        <p className="mt-2 border-t border-white/10 pt-2 text-[10.5px] leading-snug text-white/60">1,066 structural members, every one traced to the drawing it came from.</p>
      </div>

      <div className="absolute bottom-1 left-0 right-0 flex flex-wrap items-center justify-between gap-2 px-1 sm:bottom-3">
        <p className="max-w-[24rem] text-[11px] leading-snug text-white/55">Real project, built automatically from its 2D structural drawings by the CAD-to-BIM engine I develop. Name and location withheld.</p>
        {!fallback ? (
          <button type="button" onClick={() => api.current?.replay()} className="pointer-events-auto rounded-full border border-white/20 px-3 py-1 text-[11px] text-white/80 hover:border-accent-onDark hover:text-white">Replay build</button>
        ) : null}
      </div>
    </div>
  );
}
