import type { Lang } from "@/i18n/config";
import { visualLabels } from "./labels";
import { svgStrong, svgText } from "./VisualFrame";

// Documents → Extraction → Cleaning → Standardization → CFIHOS Mapping → Export
// Schematic only: no real document or attribute is shown.
export function ExtractionVisual({ lang }: { lang: Lang }) {
  const t = visualLabels[lang].extraction;
  return (
    <svg viewBox="0 0 560 380" className="block h-auto w-full" role="img" aria-label={t.aria}>
      {/* document stack */}
      <rect x="18" y="58" width="96" height="124" rx="10" className="fill-blush stroke-line" />
      <rect x="10" y="50" width="96" height="124" rx="10" className="fill-surface stroke-line" />
      {[78, 94, 110, 126, 142].map((y, i) => (
        <rect key={y} x="24" y={y} width={i % 2 ? 50 : 66} height="5" rx="2.5" className={i === 2 ? "fill-rose" : "fill-line"} />
      ))}
      <text x="10" y="200" className={svgStrong}>{t.documents}</text>
      <text x="10" y="216" className={svgText}>PDF · Excel</text>

      {/* steps: last box ends at x = 136 + 3*100 + 92 = 528 */}
      {t.steps.map((s, i) => {
        const x = 136 + i * 100;
        const last = i === t.steps.length - 1;
        return (
          <g key={s}>
            <path d={`M${x - 20} 112h14`} className="stroke-plum" strokeWidth="1.4" fill="none" />
            <path d={`M${x - 10} 108l4 4-4 4`} className="stroke-plum" strokeWidth="1.4" fill="none" />
            <rect x={x} y="82" width="92" height="60" rx="12" className={last ? "fill-plum" : "fill-surface stroke-line"} />
            <text
              x={x + 46}
              y="117"
              textAnchor="middle"
              className={`font-sans text-[11px] font-semibold ${last ? "fill-on-plum" : "fill-ink"}`}
            >
              {s}
            </text>
          </g>
        );
      })}

      <path d="M482 142v34" className="stroke-plum" strokeWidth="1.4" fill="none" strokeDasharray="3 4" />

      {/* results table */}
      <rect x="140" y="190" width="400" height="168" rx="14" className="fill-surface stroke-line" />
      <text x="160" y="218" className={svgStrong}>{t.mapped}</text>
      <text x="420" y="218" className={svgText}>{t.export}</text>
      {["Excel", "JSON", "DB"].map((f, i) => (
        <g key={f}>
          <rect x={420 + i * 40} y="228" width="34" height="20" rx="10" className="fill-blush" />
          <text x={437 + i * 40} y="242" textAnchor="middle" className="fill-plum font-sans text-[9.5px] font-semibold">{f}</text>
        </g>
      ))}
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x="160" y={262 + r * 22} width={90 - (r % 2) * 18} height="7" rx="3.5" className="fill-line" />
          <rect x="270" y={262 + r * 22} width={70 + (r % 3) * 14} height="7" rx="3.5" className="fill-blush" />
          <circle cx="380" cy={265.5 + r * 22} r="5" className={r === 2 ? "fill-rose" : "fill-sage"} />
          <rect x="396" y={262 + r * 22} width="40" height="7" rx="3.5" className="fill-line" />
        </g>
      ))}
      <text x="452" y="268" className={svgText}>{t.traceable[0]}</text>
      <text x="452" y="284" className={svgText}>{t.traceable[1]}</text>

      <circle cx="16" cy="292" r="5" className="fill-sage" />
      <text x="28" y="296" className={svgText}>{t.matched}</text>
      <circle cx="16" cy="314" r="5" className="fill-rose" />
      <text x="28" y="318" className={svgText}>{t.review}</text>
    </svg>
  );
}
