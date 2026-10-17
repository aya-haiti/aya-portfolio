import type { ReactNode } from "react";

// Shared frame for every project illustration: soft panel, tiny window bar, caption.
export function VisualFrame({ children, label, caption, zoom = false }: { children: ReactNode; label: string; caption?: string; zoom?: boolean }) {
  return (
    <figure className="m-0 min-w-0">
      <div
        className={`overflow-hidden rounded-[1.4rem] border border-line bg-surface shadow-[0_30px_60px_-40px_rgb(var(--ink)/0.35)] transition-[box-shadow,border-color] duration-500 ${
          zoom ? "group-hover:border-plum/40 group-hover:shadow-[0_36px_70px_-40px_rgb(var(--plum)/0.45)]" : ""
        }`}
      >
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-rose/70" aria-hidden />
          <span className="h-2 w-2 rounded-full bg-sage" aria-hidden />
          <span className="h-2 w-2 rounded-full bg-line" aria-hidden />
          <span className="ml-3 truncate text-[0.72rem] font-medium text-muted">{label}</span>
        </div>
        <div
          className="overflow-hidden p-4 sm:p-6"
          style={{ background: "radial-gradient(120% 90% at 100% 0%, rgb(var(--blush)) 0%, transparent 60%)" }}
        >
          <div className={zoom ? "transition-transform duration-700 ease-out group-hover:scale-[1.025]" : ""}>{children}</div>
        </div>
      </div>
      {caption && <figcaption className="mt-3 text-[0.82rem] text-muted">{caption}</figcaption>}
    </figure>
  );
}

export const svgText = "fill-muted font-sans text-[11px]";
export const svgStrong = "fill-ink font-sans text-[13px] font-semibold";
