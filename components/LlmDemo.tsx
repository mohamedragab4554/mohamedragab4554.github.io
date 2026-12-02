/**
 * What the drawing-reading language model does, shown on a made-up drawing (no client
 * material): it is asked about a spot on the sheet and answers, or says it cannot read it.
 */
const QA = [
  { n: 1, q: "Which grid lines is this column on?", a: "Grid B / 2", ok: true },
  { n: 2, q: "What is the slab level?", a: "+3.50 m, top of slab", ok: true },
  { n: 3, q: "What scale is this sheet?", a: "1:100", ok: true },
  { n: 4, q: "What is the tag on this column?", a: "I can't read this tag clearly. Sent to an engineer to check.", ok: false },
];

const XS = [70, 230, 390, 550];
const YS = [70, 200, 330];

function Marker({ x, y, n, warn = false }: { x: number; y: number; n: number; warn?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r="13" fill={warn ? "#F0A35E" : "#14A39E"} stroke="#fff" strokeWidth="2.5" />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">{n}</text>
    </g>
  );
}

export function LlmDrawing({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 440" className={className} role="img" aria-label="Part of a made-up structural floor plan with grid lines A to D and 1 to 3, columns, beams, a slab level and a title block. Four numbered markers show where the language model was asked questions.">
      <rect width="640" height="440" fill="#F7F5EF" />
      {/* grid */}
      {XS.map((x, i) => (
        <g key={`gx${x}`}>
          <line x1={x} y1="34" x2={x} y2="360" stroke="#8A8F98" strokeWidth="1" strokeDasharray="14 4 3 4" />
          <circle cx={x} cy="22" r="12" fill="#fff" stroke="#2B2F36" strokeWidth="1.4" />
          <text x={x} y="27" textAnchor="middle" fontSize="13" fill="#2B2F36" fontFamily="Arial, sans-serif">{"ABCD"[i]}</text>
        </g>
      ))}
      {YS.map((y, j) => (
        <g key={`gy${y}`}>
          <line x1="34" y1={y} x2="590" y2={y} stroke="#8A8F98" strokeWidth="1" strokeDasharray="14 4 3 4" />
          <circle cx="22" cy={y} r="12" fill="#fff" stroke="#2B2F36" strokeWidth="1.4" />
          <text x="22" y={y + 5} textAnchor="middle" fontSize="13" fill="#2B2F36" fontFamily="Arial, sans-serif">{j + 1}</text>
        </g>
      ))}
      {/* slab hatch */}
      <rect x="230" y="200" width="160" height="130" fill="url(#hatch)" opacity=".55" />
      <defs>
        <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="#B9B3A3" strokeWidth="1" />
        </pattern>
      </defs>
      {/* beams */}
      {YS.map((y) => <g key={`b${y}`}><line x1="70" y1={y - 5} x2="550" y2={y - 5} stroke="#2B2F36" strokeWidth="1.2" /><line x1="70" y1={y + 5} x2="550" y2={y + 5} stroke="#2B2F36" strokeWidth="1.2" /></g>)}
      {XS.map((x) => <g key={`bv${x}`}><line x1={x - 5} y1="70" x2={x - 5} y2="330" stroke="#2B2F36" strokeWidth="1.2" /><line x1={x + 5} y1="70" x2={x + 5} y2="330" stroke="#2B2F36" strokeWidth="1.2" /></g>)}
      {/* columns + tags */}
      {YS.flatMap((y, j) => XS.map((x, i) => {
        const k = j * 4 + i + 1;
        const smudged = j === 2 && i === 3;
        return (
          <g key={`c${k}`}>
            <rect x={x - 11} y={y - 11} width="22" height="22" fill="#2B2F36" />
            {smudged ? (
              <g>
                <ellipse cx={x + 30} cy={y - 18} rx="22" ry="9" fill="#9C9584" opacity=".55" />
                <text x={x + 16} y={y - 14} fontSize="11" fill="#5B5F66" fontFamily="Arial, sans-serif" opacity=".6">C?</text>
              </g>
            ) : (
              <text x={x + 15} y={y - 15} fontSize="11" fill="#2B2F36" fontFamily="Arial, sans-serif">C{k}</text>
            )}
          </g>
        );
      }))}
      {/* level tag */}
      <rect x="270" y="252" width="82" height="22" fill="#fff" stroke="#2B2F36" strokeWidth="1" />
      <text x="311" y="267" textAnchor="middle" fontSize="11.5" fill="#2B2F36" fontFamily="Arial, sans-serif">+3.50 TOS</text>
      {/* dimension chain */}
      <line x1="70" y1="378" x2="550" y2="378" stroke="#2B2F36" strokeWidth="1" />
      {XS.map((x) => <line key={`d${x}`} x1={x - 5} y1="383" x2={x + 5} y2="373" stroke="#2B2F36" strokeWidth="1.4" />)}
      {[150, 310, 470].map((x) => <text key={`dt${x}`} x={x} y="372" textAnchor="middle" fontSize="11" fill="#2B2F36" fontFamily="Arial, sans-serif">6000</text>)}
      {/* title block */}
      <rect x="430" y="396" width="200" height="36" fill="#fff" stroke="#2B2F36" strokeWidth="1.2" />
      <line x1="560" y1="396" x2="560" y2="432" stroke="#2B2F36" strokeWidth="1" />
      <text x="438" y="411" fontSize="10" fill="#2B2F36" fontFamily="Arial, sans-serif">FIRST FLOOR PLAN</text>
      <text x="438" y="425" fontSize="9" fill="#5B5F66" fontFamily="Arial, sans-serif">S-101 · REV P2</text>
      <text x="595" y="418" textAnchor="middle" fontSize="11" fill="#2B2F36" fontFamily="Arial, sans-serif">1:100</text>
      {/* question markers */}
      <Marker x={252} y={176} n={1} />
      <Marker x={372} y={262} n={2} />
      <Marker x={595} y={386} n={3} />
      <Marker x={600} y={300} n={4} warn />
    </svg>
  );
}

export default function LlmDemo() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start">
      <figure>
        <div className="overflow-hidden rounded-xl border border-white/15 shadow-[0_30px_70px_-35px_rgba(0,0,0,.8)]">
          <LlmDrawing className="block h-auto w-full" />
        </div>
        <figcaption className="mt-2 text-[13px] text-white/65">Made-up drawing for this page. Real client drawings never leave the offline server.</figcaption>
      </figure>
      <ol className="grid gap-3" aria-label="Questions asked and the model's answers">
        {QA.map((x) => (
          <li key={x.n} className="rounded-xl border border-white/12 bg-white/[0.04] p-4">
            <p className="flex items-start gap-3 text-[15px] text-white/85">
              <span aria-hidden className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white" style={{ background: x.ok ? "#14A39E" : "#F0A35E" }}>{x.n}</span>
              <span><span className="sr-only">Question {x.n}: </span>{x.q}</span>
            </p>
            <p className={`ml-9 mt-2 rounded-lg px-3 py-2 text-[15px] font-medium ${x.ok ? "bg-[#14A39E]/15 text-[#7FE3DD]" : "bg-[#F0A35E]/15 text-[#F6C08E]"}`}>
              <span className="sr-only">Answer: </span>{x.a}
            </p>
          </li>
        ))}
        <li className="px-1 text-[13.5px] leading-relaxed text-white/65">
          Counting columns and adding up dimensions are done by ordinary code, not by the language model, so the numbers are exact.
        </li>
      </ol>
    </div>
  );
}
