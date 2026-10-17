import type { Lang } from "@/i18n/config";
import { visualLabels } from "./labels";
import { svgStrong, svgText } from "./VisualFrame";

// Sources → Airflow → MinIO → PostgreSQL → Power BI / recommendation layer
const sources = ["Kaggle", "France Travail", "Rekrute", "Adzuna"];

export function DataPipelineVisual({ lang }: { lang: Lang }) {
  const t = visualLabels[lang].data;
  return (
    <svg viewBox="0 0 560 380" className="block h-auto w-full" role="img" aria-label={t.aria}>
      <text x="14" y="30" className={svgText}>{t.sources}</text>
      {sources.map((s, i) => (
        <g key={s}>
          <rect x="14" y={44 + i * 52} width="118" height="38" rx="19" className="fill-surface stroke-line" />
          <circle cx="34" cy={63 + i * 52} r="5" className={i % 2 ? "fill-rose" : "fill-sage"} />
          <text x="46" y={67 + i * 52} className="fill-ink font-sans text-[12px] font-semibold">{s}</text>
          <path d={`M132 ${63 + i * 52} C 160 ${63 + i * 52}, 158 140, 182 140`} className="stroke-line" strokeWidth="1.4" fill="none" />
        </g>
      ))}

      {/* Airflow node */}
      <circle cx="194" cy="140" r="12" className="fill-plum" />
      <path d="M206 140h26" className="stroke-plum" strokeWidth="1.4" />

      {/* MinIO lake */}
      <rect x="232" y="44" width="150" height="196" rx="16" className="fill-surface stroke-line" />
      <text x="248" y="70" className={svgStrong}>{t.lake}</text>
      {t.layers.map(([name, note], i) => (
        <g key={name}>
          <rect x="248" y={84 + i * 48} width="118" height="38" rx="10" className={i === 2 ? "fill-blush stroke-plum" : "fill-bg stroke-line"} />
          <text x="262" y={108 + i * 48} className="fill-ink font-sans text-[12px] font-semibold">{name}</text>
          <text x="318" y={108 + i * 48} className={svgText}>{note}</text>
        </g>
      ))}

      {/* orchestration band */}
      <rect x="14" y="270" width="368" height="44" rx="22" className="fill-blush" />
      <text x="34" y="297" className="fill-plum font-sans text-[12px] font-semibold">{t.orchestration}</text>
      <text x="318" y="297" className={svgText}>Docker</text>
      <path d="M194 152v118M307 240v30" className="stroke-plum" strokeWidth="1.2" strokeDasharray="3 4" fill="none" />

      {/* PostgreSQL */}
      <path d="M382 116h24" className="stroke-plum" strokeWidth="1.4" />
      <rect x="406" y="44" width="140" height="120" rx="14" className="fill-surface stroke-line" />
      <text x="420" y="70" className={svgStrong}>PostgreSQL</text>
      <circle cx="476" cy="110" r="9" className="fill-plum" />
      {[[442, 94], [510, 94], [448, 132], [504, 132]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M476 110L${x} ${y}`} className="stroke-line" strokeWidth="1.2" />
          <circle cx={x} cy={y} r="5" className="fill-rose" />
        </g>
      ))}
      <text x="420" y="154" className={svgText}>{t.star}</text>

      {/* serving */}
      <path d="M476 164v18" className="stroke-plum" strokeWidth="1.4" />
      <rect x="406" y="182" width="140" height="176" rx="14" className="fill-surface stroke-line" />
      <text x="420" y="206" className={svgText}>{t.serving}</text>
      <text x="420" y="226" className={svgStrong}>Power BI</text>
      {[30, 50, 38, 62, 44].map((h, i) => (
        <rect key={i} x={422 + i * 22} y={300 - h} width="12" height={h} rx="3" className={i === 3 ? "fill-plum" : "fill-rose/60"} />
      ))}
      <path d="M418 302h116" className="stroke-line" strokeWidth="1" />
      <rect x="418" y="314" width="116" height="30" rx="15" className="fill-blush" />
      <text x="476" y="333" textAnchor="middle" className="fill-plum font-sans text-[9.5px] font-semibold">{t.recommendation}</text>
    </svg>
  );
}
