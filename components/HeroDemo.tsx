"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Home-page proof: a real site photo, then the same photo with the cracks my trained
 * U-Net drew on it (MSc external validation, industry photos from Belfast). The divider
 * sweeps by itself so a visitor sees the AI working without doing anything; dragging
 * or using the slider takes over.
 */
const PHOTOS = [
  { id: "IMG_3442", where: "Concrete wall" },
  { id: "20250220_083026", where: "Column with services" },
];

export default function HeroDemo() {
  const [i, setI] = useState(0);
  const [pos, setPos] = useState(100);
  const [auto, setAuto] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPos(45); return; }
    let raf = 0;
    const start = performance.now();
    // 0–0.6 s show photo · 0.6–2.6 s sweep to reveal AI · hold · sweep back · next photo
    const CYCLE = 7600;
    const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
    let last = -1;
    const tick = (now: number) => {
      const t = (now - start) % CYCLE;
      const n = Math.floor((now - start) / CYCLE);
      if (n !== last) { last = n; setI(n % PHOTOS.length); }
      let p = 100;
      if (t < 800) p = 100;
      else if (t < 3000) p = 100 - 100 * ease((t - 800) / 2200);
      else if (t < 5600) p = 0;
      else if (t < 7400) p = 100 * ease((t - 5600) / 1800);
      setPos(p);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [auto]);

  const fromPointer = (x: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  };
  const take = () => setAuto(false);
  const cur = PHOTOS[i];
  const base = `/images/inference/${cur.id}`;
  const revealed = pos < 50;

  return (
    <figure className="mx-auto w-full max-w-[440px]">
      <div
        ref={box}
        className="relative aspect-[4/3] w-full touch-pan-y select-none overflow-hidden rounded-2xl border border-white/15 bg-[#0B1522] shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)] sm:aspect-[4/5]"
        onPointerDown={(e) => { take(); drag.current = true; (e.target as Element).setPointerCapture?.(e.pointerId); fromPointer(e.clientX); }}
        onPointerMove={(e) => { if (drag.current) fromPointer(e.clientX); }}
        onPointerUp={() => { drag.current = false; }}
        onPointerCancel={() => { drag.current = false; }}
      >
        {/* AI result underneath, plain photo on top, clipped by the divider */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${base}_unet.webp`} alt={`${cur.where}: the cracks my AI model found, drawn in red`} width={960} height={1280} fetchPriority="high" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}_input.webp`} alt={`${cur.where}: original site photo`} width={960} height={1280} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div aria-hidden className="absolute inset-y-0 w-[2px] bg-white shadow-[0_0_12px_rgba(95,211,205,.9)]" style={{ left: `calc(${pos}% - 1px)`, opacity: pos > 0.5 && pos < 99.5 ? 1 : 0 }} />
        <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-[#E5484D] px-2.5 py-1 text-[13px] font-semibold text-white shadow" style={{ opacity: revealed ? 1 : 0.35, transition: "opacity .3s" }}>
          Cracks found by my AI
        </span>
        <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-[#0A1220]/85 px-2.5 py-1 text-[13px] font-medium text-white" style={{ opacity: revealed ? 0.35 : 1, transition: "opacity .3s" }}>
          Site photo
        </span>
      </div>
      <label className="sr-only" htmlFor="hero-range">Compare the site photo with the AI result</label>
      <input id="hero-range" type="range" min={0} max={100} value={Math.round(pos)} onChange={(e) => { take(); setPos(Number(e.target.value)); }}
        className="compare-range mt-3 w-full" style={{ accentColor: "#5FD3CD" }} />
      <figcaption className="mt-2 text-[13.5px] leading-snug text-white/70">
        Real inspection photos from a Belfast site. The red lines were drawn by a crack model I trained, not by hand. Drag to compare.
      </figcaption>
    </figure>
  );
}
