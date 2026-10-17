import type { Lang } from "@/i18n/config";
import { visualLabels } from "./labels";
import { svgStrong, svgText } from "./VisualFrame";

// App-style mock: capture area (abstract silhouette, no real face) + attendance dashboard.
const status = [true, true, false, true, true];

export function AttendifyVisual({ lang }: { lang: Lang }) {
  const t = visualLabels[lang].attendify;
  return (
    <svg viewBox="0 0 560 380" className="block h-auto w-full" role="img" aria-label={t.aria}>
      <rect x="14" y="16" width="262" height="270" rx="16" className="fill-bg stroke-line" />
      <text x="32" y="42" className={svgText}>{t.camera}</text>
      <circle cx="252" cy="38" r="4" className="fill-rose" />
      <circle cx="145" cy="138" r="40" className="fill-blush" />
      <path d="M78 262c6-46 34-70 67-70s61 24 67 70" className="fill-blush" />
      <path d="M92 88h18M92 88v18M198 88h-18M198 88v18M92 196h18M92 196v-18M198 196h-18M198 196v-18" className="stroke-plum" strokeWidth="2" fill="none" />
      {[[130, 132], [160, 132], [145, 148], [134, 162], [145, 166], [156, 162]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="2.2" className="fill-plum" />
      ))}
      <rect x="32" y="300" width="244" height="64" rx="14" className="fill-plum" />
      <text x="50" y="326" className="fill-on-plum font-sans text-[10.5px]">{t.recognition}</text>
      <text x="50" y="348" className="fill-on-plum font-sans text-[13.5px] font-semibold">{t.match}</text>

      <rect x="296" y="16" width="250" height="348" rx="16" className="fill-surface stroke-line" />
      <text x="316" y="46" className={svgStrong}>{t.attendance}</text>
      <text x="316" y="64" className={svgText}>{t.session}</text>
      <path d="M296 80h250" className="stroke-line" strokeWidth="1" />
      {status.map((ok, i) => {
        const y = 108 + i * 46;
        return (
          <g key={i}>
            <circle cx="328" cy={y} r="12" className="fill-blush" />
            <text x="350" y={y + 4} className="fill-ink font-sans text-[12.5px] font-semibold">{`${t.student} 0${i + 1}`}</text>
            <rect x="452" y={y - 11} width="78" height="22" rx="11" className={ok ? "fill-sage/40" : "fill-rose/30"} />
            <text x="491" y={y + 4} textAnchor="middle" className="fill-ink font-sans text-[10.5px] font-semibold">{ok ? t.present : t.absent}</text>
          </g>
        );
      })}
      <text x="316" y="346" className={svgText}>{t.saved}</text>
    </svg>
  );
}
