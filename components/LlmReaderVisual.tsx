"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/lib/useInView";

/**
 * Animated walk-through of the local LLM drawing reader on a synthetic plan
 * (no client drawing): CV finds the columns, code measures and counts,
 * the fine-tuned VLM reads the labels (and abstains when it cannot), then the checks pass.
 */
const XS = [70, 170, 270, 370, 470];
const YS = [70, 150, 230, 310];
const GRID_X = ["A", "B", "C", "D", "E"];
const GRID_Y = ["1", "2", "3", "4"];
const COLS = YS.flatMap((y, j) => XS.map((x, i) => ({ x, y, k: j * 5 + i })));
const STAGES = [
  { t: 0, label: "Drawing sheet", detail: "Plan rendered to tiles, title block kept" },
  { t: 0.18, label: "CV finds", detail: "Segmentation model detects every column" },
  { t: 0.42, label: "Code measures", detail: "Counting and dimension sums done in code" },
  { t: 0.58, label: "VLM reads & judges", detail: "Fine-tuned Qwen 9B reads labels, or says it cannot" },
  { t: 0.88, label: "Checked", detail: "Second-evidence check, then engineer review" },
];
const QA = [
  { q: "Grid label, left axis?", a: "A", ok: true },
  { q: "Level tag on slab?", a: "+3.50 TOS", ok: true },
  { q: "Drawing scale?", a: "1:100", ok: true },
  { q: "Tag on smudged column C3?", a: "Cannot read: flagged for review", ok: false },
];
const LOOP = 11000;

export default function LlmReaderVisual({ accent }: { accent: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setT(0.97); return; }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => { setT(((now - start) % LOOP) / LOOP); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  const stage = STAGES.reduce((s, st, i) => (t >= st.t ? i : s), 0);
  const sweep = Math.min(1, t / 0.18);
  const found = t < 0.18 ? 0 : Math.min(COLS.length, Math.floor(((t - 0.18) / 0.22) * COLS.length) + 1);
  const measured = t >= 0.42;
  const answers = t < 0.58 ? 0 : Math.min(QA.length, Math.floor(((t - 0.58) / 0.28) * QA.length) + 1);
  const checked = t >= 0.88;
  const dim = Math.min(1, Math.max(0, (t - 0.42) / 0.12));

  return (
    <div ref={ref} className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-start">
      {/* plan */}
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0C1626] p-3">
        <svg viewBox="0 0 540 400" className="h-auto w-full" role="img" aria-label="Synthetic structural plan: columns detected, measured and read by the language model">
          <rect x="1" y="1" width="538" height="398" rx="6" fill="#0E1B2D" stroke="rgba(255,255,255,0.08)" />
          {XS.map((x, i) => (
            <g key={`gx${i}`}>
              <line x1={x} y1="38" x2={x} y2="342" stroke="rgba(142,166,245,0.35)" strokeDasharray="6 4" />
              <circle cx={x} cy="26" r="11" fill="none" stroke="rgba(142,166,245,0.6)" />
              <text x={x} y="30" textAnchor="middle" fontSize="11" fill="#C9D5EC" className="font-mono">{GRID_X[i]}</text>
            </g>
          ))}
          {YS.map((y, j) => (
            <g key={`gy${j}`}>
              <line x1="38" y1={y} x2="502" y2={y} stroke="rgba(142,166,245,0.35)" strokeDasharray="6 4" />
              <circle cx="24" cy={y} r="11" fill="none" stroke="rgba(142,166,245,0.6)" />
              <text x="24" y={y + 4} textAnchor="middle" fontSize="11" fill="#C9D5EC" className="font-mono">{GRID_Y[j]}</text>
            </g>
          ))}
          {/* beams */}
          {YS.map((y) => <line key={`b${y}`} x1="70" y1={y} x2="470" y2={y} stroke="rgba(233,238,247,0.28)" strokeWidth="5" />)}
          {/* columns */}
          {COLS.map((c) => (
            <g key={c.k}>
              <rect x={c.x - 9} y={c.y - 9} width="18" height="18" fill={c.k === 12 ? "rgba(233,238,247,0.35)" : "#E8EEF7"} opacity={c.k === 12 ? 0.6 : 0.9} />
              <text x={c.x + 13} y={c.y - 12} fontSize="8.5" fill="rgba(201,213,236,0.7)" className="font-mono">{c.k === 12 ? "C?" : `C${c.k + 1}`}</text>
            </g>
          ))}
          <text x="300" y="196" fontSize="9" fill="rgba(201,213,236,0.75)" className="font-mono">+3.50 TOS</text>
          {/* title block */}
          <rect x="400" y="372" width="132" height="22" fill="none" stroke="rgba(255,255,255,0.18)" />
          <text x="406" y="387" fontSize="8.5" fill="rgba(201,213,236,0.7)" className="font-mono">S-101 · SCALE 1:100</text>
          {/* scan sweep */}
          {t < 0.2 ? <rect x={38 + sweep * 464 - 30} y="38" width="30" height="304" fill={accent} opacity="0.14" /> : null}
          {/* detections */}
          {COLS.slice(0, found).map((c) => (
            <rect key={`d${c.k}`} x={c.x - 14} y={c.y - 14} width="28" height="28" rx="3" fill="none" stroke={c.k === 12 ? "#F2B65E" : "#5FD3CD"} strokeWidth="1.8" />
          ))}
          {/* dimension chain */}
          {measured ? (
            <g opacity={dim}>
              <line x1="70" y1="360" x2={70 + 400 * dim} y2="360" stroke={accent} strokeWidth="1.5" />
              {XS.map((x) => <line key={`t${x}`} x1={x} y1="354" x2={x} y2="366" stroke={accent} strokeWidth="1.5" opacity={x <= 70 + 400 * dim ? 1 : 0} />)}
              <text x="214" y="347" fontSize="10" fill={accent} className="font-mono">4 × 6.00 = 24.00 m</text>
            </g>
          ) : null}
        </svg>
        <p className="mt-2 px-1 font-mono text-[10.5px] text-white/45">Illustration on a synthetic plan. Client drawings stay on the offline server.</p>
      </div>

      {/* reader panel */}
      <div className="flex flex-col gap-3">
        <ol className="grid gap-1.5">
          {STAGES.map((s, i) => (
            <li key={s.label} className={`flex items-start gap-3 rounded-lg border px-3 py-2 transition-colors duration-300 ${i === stage ? "border-white/25 bg-white/[0.06]" : "border-white/10"}`}>
              <span className="mt-0.5 font-mono text-[11px]" style={{ color: i <= stage ? accent : "rgba(255,255,255,0.35)" }}>{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className={`block text-[14px] font-semibold ${i <= stage ? "text-white" : "text-white/45"}`}>{s.label}</span>
                <span className="block text-[12.5px] leading-snug text-white/55">{s.detail}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="grid grid-cols-2 gap-2 font-mono text-[12px]">
          <div className="rounded-lg border border-white/10 p-3"><span className="text-white/50">Columns found</span><span className="mt-1 block text-[20px] font-semibold text-white">{found}</span></div>
          <div className="rounded-lg border border-white/10 p-3"><span className="text-white/50">Grid span (code)</span><span className="mt-1 block text-[20px] font-semibold text-white">{measured ? "24.00 m" : "—"}</span></div>
        </div>
        <div className="rounded-lg border border-white/10 bg-[#0C1626] p-3 font-mono text-[12px] leading-relaxed">
          <p className="text-white/45">qwen-9b-vlm · reader</p>
          {QA.slice(0, answers).map((x) => (
            <p key={x.q} className="mt-1.5">
              <span className="text-white/60">Q: {x.q}</span><br />
              <span style={{ color: x.ok ? "#5FD3CD" : "#F2B65E" }}>A: {x.a}</span>
            </p>
          ))}
          {answers === 0 ? <p className="mt-1.5 text-white/35">idle until the elements are found and measured…</p> : null}
          {checked ? <p className="mt-2 border-t border-white/10 pt-2" style={{ color: accent }}>✓ checks passed · 1 item sent to engineer review</p> : null}
        </div>
      </div>
    </div>
  );
}
