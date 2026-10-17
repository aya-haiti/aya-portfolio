// Consistent tag styles used everywhere:
//   CategoryTags → soft plum pills (what the project is about)
//   StackList    → small outlined labels (what it is built with)
import { Users } from "lucide-react";

export function CategoryTags({ items, label = "Categories" }: { items: string[]; label?: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((c) => (
        <li key={c} className="rounded-full bg-blush px-3 py-1 text-[0.76rem] font-semibold text-plum">
          {c}
        </li>
      ))}
    </ul>
  );
}

export function StackList({ items, className = "", label = "Technologies" }: { items: string[]; className?: string; label?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label={label}>
      {items.map((t) => (
        <li key={t} className="rounded-md border border-line px-2 py-0.5 text-[0.78rem] font-medium text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function CollabBadge({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/70 px-2.5 py-1 text-[0.74rem] font-semibold text-ink/80">
      <Users size={13} className="text-sage" aria-hidden />
      {text}
    </span>
  );
}
