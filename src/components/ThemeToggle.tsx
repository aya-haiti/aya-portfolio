"use client";

import { Moon, Sun } from "lucide-react";
import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

// The visible icon/label is driven by CSS (.dark-only / .light-only in globals.css),
// so the button is correct on the very first paint.
export function ThemeToggle({ lang }: { lang: Lang }) {
  const t = ui[lang].theme;
  const toggle = () => {
    const c = document.documentElement.classList;
    const next = !c.contains("dark");
    c.toggle("dark", next);
    c.toggle("light", !next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      data-theme-toggle
      aria-label={t.toggle}
      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 text-[0.82rem] font-semibold text-ink transition-colors duration-300 hover:border-plum hover:text-plum sm:px-3.5"
    >
      <span className="light-only inline-flex items-center gap-2">
        <Moon size={15} strokeWidth={1.8} aria-hidden />
        <span className="hidden sm:inline">{t.dark}</span>
      </span>
      <span className="dark-only items-center gap-2">
        <Sun size={15} strokeWidth={1.8} aria-hidden />
        <span className="hidden sm:inline">{t.light}</span>
      </span>
    </button>
  );
}
