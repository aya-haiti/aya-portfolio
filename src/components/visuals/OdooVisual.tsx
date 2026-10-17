import type { Lang } from "@/i18n/config";
import { visualLabels } from "./labels";
import { svgText } from "./VisualFrame";

// Clinic workflow: patients → appointments → consultations → prescriptions,
// with doctors attached, inside the access-control boundary of the Odoo 16 module.
export function OdooVisual({ lang }: { lang: Lang }) {
  const t = visualLabels[lang].odoo;
  const xs = [30, 158, 286, 414];
  return (
    <svg viewBox="0 0 560 380" className="block h-auto w-full" role="img" aria-label={t.aria}>
      <rect x="14" y="16" width="532" height="348" rx="22" className="fill-none stroke-line" strokeDasharray="4 6" />
      <text x="34" y="42" className={svgText}>{t.access}</text>

      {/* module header */}
      <rect x="30" y="62" width="500" height="54" rx="14" className="fill-plum" />
      <text x="280" y="95" textAnchor="middle" className="fill-on-plum font-display text-[18px]">{t.module}</text>

      {/* workflow */}
      {t.flow.map((step, i) => {
        const x = xs[i];
        return (
          <g key={step}>
            <path d={`M${x + 58} 116v34`} className="stroke-line" strokeWidth="1.2" strokeDasharray="3 4" />
            <rect x={x} y="150" width="116" height="92" rx="16" className={i === 3 ? "fill-blush stroke-plum" : "fill-surface stroke-line"} />
            <text x={x + 16} y="176" className={svgText}>{`0${i + 1}`}</text>
            <text x={x + 16} y="200" className="fill-ink font-sans text-[12.5px] font-semibold">{step}</text>
            {[0, 1].map((r) => (
              <rect key={r} x={x + 16} y={214 + r * 10} width={r ? 50 : 76} height="5" rx="2.5" className="fill-line" />
            ))}
            {i < 3 && (
              <g>
                <path d={`M${x + 118} 196h8`} className="stroke-plum" strokeWidth="1.5" />
                <path d={`M${x + 122} 192l4 4-4 4`} className="stroke-plum" strokeWidth="1.5" fill="none" />
              </g>
            )}
          </g>
        );
      })}

      {/* doctors attached to appointments & consultations */}
      <path d="M216 242v34h128v-34" className="stroke-rose" strokeWidth="1.4" fill="none" />
      <rect x="216" y="276" width="128" height="38" rx="19" className="fill-surface stroke-line" />
      <circle cx="238" cy="295" r="5" className="fill-rose" />
      <text x="250" y="299" className="fill-ink font-sans text-[12px] font-semibold">{t.doctors}</text>

      <text x="526" y="346" textAnchor="end" className={svgText}>{t.data}</text>
    </svg>
  );
}
