import type { Lang } from "@/i18n/config";
import { fmt, visualLabels } from "./labels";
import { svgStrong, svgText } from "./VisualFrame";

// Three approaches + the reported evaluation scores, drawn to scale (0 → 1).
const names = { en: ["Seq2Seq", "FLAN-T5", "Hybrid RAG"], fr: ["Seq2Seq", "FLAN-T5", "RAG hybride"] };
const X0 = 150;
const W = 300; // width for a score of 1.0

export function RagVisual({ lang }: { lang: Lang }) {
  const t = visualLabels[lang].rag;
  const scores = [
    { label: "ROUGE-L", value: 0.6696 },
    { label: "ROUGE-1", value: 0.6864 },
    { label: t.semantic, value: 0.9449 },
  ];
  return (
    <svg viewBox="0 0 560 380" className="block h-auto w-full" role="img" aria-label={t.aria}>
      {names[lang].map((n, i) => {
        const x = 14 + i * 180;
        const rag = i === 2;
        return (
          <g key={n}>
            <rect x={x} y="20" width="170" height="84" rx="14" className={rag ? "fill-plum" : "fill-surface stroke-line"} />
            <text x={x + 16} y="44" className={rag ? "fill-on-plum font-sans text-[10px]" : svgText}>{`${t.approach} ${i + 1}`}</text>
            <text x={x + 16} y="70" className={`font-sans text-[15px] font-semibold ${rag ? "fill-on-plum" : "fill-ink"}`}>{n}</text>
            <text x={x + 16} y="90" className={rag ? "fill-on-plum font-sans text-[10.5px]" : svgText}>{t.notes[i]}</text>
          </g>
        );
      })}

      <rect x="14" y="128" width="530" height="232" rx="16" className="fill-surface stroke-line" />
      <text x="34" y="158" className={svgStrong}>{t.reported}</text>
      <text x="34" y="176" className={svgText}>{t.scale}</text>

      {[0, 0.5, 1].map((v) => (
        <g key={v}>
          <path d={`M${X0 + v * W} 196v130`} className="stroke-line" strokeWidth="1" strokeDasharray={v === 0 ? undefined : "3 4"} />
          <text x={X0 + v * W} y="344" textAnchor="middle" className={svgText}>{v === 0.5 ? fmt(lang, 0.5, 1) : v}</text>
        </g>
      ))}
      {scores.map((s, i) => {
        const y = 206 + i * 40;
        const w = s.value * W;
        return (
          <g key={s.label}>
            <text x="34" y={y + 13} className="fill-ink font-sans text-[12px] font-semibold">{s.label}</text>
            <rect x={X0} y={y} width={W} height="18" rx="9" className="fill-blush" />
            <rect x={X0} y={y} width={w} height="18" rx="9" className={i === 2 ? "fill-plum" : "fill-rose"} />
            <text x={X0 + W + 10} y={y + 13} className="fill-ink font-sans text-[11px] font-semibold">{fmt(lang, s.value)}</text>
          </g>
        );
      })}
    </svg>
  );
}
