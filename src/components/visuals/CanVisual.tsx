import type { Lang } from "@/i18n/config";
import { visualLabels } from "./labels";
import { svgStrong, svgText } from "./VisualFrame";

// Bracket + training-data card + illustrative Monte Carlo distribution (no invented results).
export function CanVisual({ lang }: { lang: Lang }) {
  const t = visualLabels[lang].can;
  const L = [52, 100, 148, 196];
  return (
    <svg viewBox="0 0 560 380" className="block h-auto w-full" role="img" aria-label={t.aria}>
      <text x="14" y="28" className={svgText}>{t.bracket}</text>
      {L.map((y) => (
        <g key={`l${y}`}>
          <rect x="14" y={y - 11} width="58" height="22" rx="11" className="fill-surface stroke-line" />
          <path d={`M72 ${y}h18`} className="stroke-line" strokeWidth="1.3" />
        </g>
      ))}
      <path d="M90 52v48M90 148v48M90 76h20M90 172h20M110 76v96M110 124h22" className="stroke-line" strokeWidth="1.3" fill="none" />
      {L.map((y) => (
        <g key={`r${y}`}>
          <rect x="250" y={y - 11} width="58" height="22" rx="11" className="fill-surface stroke-line" />
          <path d={`M250 ${y}h-18`} className="stroke-line" strokeWidth="1.3" />
        </g>
      ))}
      <path d="M232 52v48M232 148v48M232 76h-20M232 172h-20M212 76v96M212 124h-22" className="stroke-line" strokeWidth="1.3" fill="none" />
      <path d="M132 124h58" className="stroke-plum" strokeWidth="1.6" />
      <circle cx="161" cy="124" r="15" className="fill-plum" />
      <path d="M155 120h12v3a6 6 0 0 1-12 0zM161 129v4M157 134h8" className="stroke-on-plum" strokeWidth="1.4" fill="none" />
      <text x="161" y="160" textAnchor="middle" className={svgText}>{t.champion}</text>

      <rect x="336" y="16" width="208" height="196" rx="16" className="fill-surface stroke-line" />
      <text x="354" y="44" className={svgText}>{t.training}</text>
      <text x="354" y="82" className="fill-plum font-display text-[34px]">{lang === "fr" ? "8 000+" : "8,000+"}</text>
      <text x="354" y="102" className={svgText}>{t.matches}</text>
      <path d="M354 120h172" className="stroke-line" strokeWidth="1" />
      {t.steps.map((s, i) => (
        <g key={s}>
          <circle cx="360" cy={142 + i * 22} r="4" className={i === 2 ? "fill-plum" : "fill-rose"} />
          <text x="372" y={146 + i * 22} className="fill-ink font-sans text-[12px] font-medium">{s}</text>
        </g>
      ))}

      <rect x="14" y="236" width="530" height="128" rx="16" className="fill-surface stroke-line" />
      <text x="32" y="262" className={svgStrong}>{t.curve}</text>
      <text x="526" y="262" textAnchor="end" className={svgText}>{t.illustrative}</text>
      <path d="M32 344 C 120 344, 150 336, 200 318 S 280 270, 320 278 S 400 330, 450 340 S 510 344, 526 344 Z" className="fill-rose/20" />
      <path d="M32 344 C 120 344, 150 336, 200 318 S 280 270, 320 278 S 400 330, 450 340 S 510 344, 526 344" className="fill-none stroke-plum" strokeWidth="2" />
      <path d="M32 344h494" className="stroke-line" strokeWidth="1" />
    </svg>
  );
}
