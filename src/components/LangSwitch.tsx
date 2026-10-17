"use client";

import { type Lang, languages, localePath } from "@/i18n/config";
import { ui } from "@/i18n/ui";

// "EN | FR" switcher. Links to the same page in the other language and keeps the #section.
export function LangSwitch({ lang, path, className = "" }: { lang: Lang; path: string; className?: string }) {
  const t = ui[lang];
  return (
    <div role="group" aria-label={t.lang.label} className={`items-center gap-1 text-[0.8rem] font-semibold ${className || "inline-flex"}`}>
      {languages.map((l, i) => {
        const current = l === lang;
        return (
          <span key={l} className="inline-flex items-center gap-1">
            {i > 0 && <span aria-hidden className="text-line">|</span>}
            <a
              href={localePath(l, path)}
              hrefLang={l}
              lang={l}
              aria-current={current ? "true" : undefined}
              aria-label={ui[l].lang[l]}
              data-lang-link
              onClick={(e) => {
                if (current) return e.preventDefault();
                if (window.location.hash) e.currentTarget.href = localePath(l, path) + window.location.hash;
              }}
              className={`rounded-full px-2 py-1 uppercase tracking-[0.06em] transition-colors duration-300 ${
                current ? "bg-blush text-plum" : "text-muted hover:text-plum"
              }`}
            >
              {l}
            </a>
          </span>
        );
      })}
    </div>
  );
}
