"use client";

import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { type Lang, localePath } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { navOrder } from "@/content/profile";
import { LangSwitch } from "./LangSwitch";
import { ThemeToggle } from "./ThemeToggle";

type Props = {
  lang: Lang;
  /** Current page path without the language prefix, e.g. "/" or "/projects/x". */
  path: string;
  /** CV link for this language; undefined when the file is missing (button hidden). */
  cvHref?: string;
};

export function Header({ lang, path, cvHref }: Props) {
  const t = ui[lang];
  const onHome = path === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (!onHome) return;
    const sections = navOrder.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const href = (id: string) => (onHome ? `#${id}` : `${localePath(lang, "/")}#${id}`);

  return (
    <>
      <div aria-hidden className="fixed inset-x-0 top-0 z-50 bg-bg" style={{ height: "env(safe-area-inset-top, 0px)" }} />
      <header
        className={`sticky z-40 border-b transition-colors duration-300 ${
          scrolled || open ? "border-line bg-bg/90 backdrop-blur-md" : "border-transparent bg-bg"
        }`}
        style={{ top: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="page-x mx-auto flex h-[72px] max-w-[90rem] items-center gap-3 sm:gap-4">
          <Link href={onHome ? "#home" : localePath(lang, "/")} className="mr-auto flex shrink-0 items-baseline gap-1.5" onClick={() => setOpen(false)}>
            <span className="font-display text-[1.3rem] font-medium tracking-[-0.01em] text-ink sm:text-[1.35rem]">Aya Haiti</span>
            <span className="h-1.5 w-1.5 rounded-full bg-rose" aria-hidden />
          </Link>

          <nav aria-label={t.menu.main} className="hidden min-[1360px]:block">
            <ul className="flex items-center gap-[1.1rem]">
              {navOrder.slice(1).map((id) => (
                <li key={id}>
                  <a
                    href={href(id)}
                    aria-current={onHome && active === id ? "true" : undefined}
                    data-nav={id}
                    className={`group relative py-1 text-[0.86rem] font-medium transition-colors duration-300 hover:text-plum ${
                      onHome && active === id ? "text-plum" : "text-muted"
                    }`}
                  >
                    {t.nav[id]}
                    <span
                      aria-hidden
                      className={`absolute -bottom-0.5 left-0 h-px bg-plum transition-all duration-300 group-hover:w-full ${
                        onHome && active === id ? "w-full" : "w-0"
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <LangSwitch lang={lang} path={path} className="hidden sm:inline-flex" />
          <ThemeToggle lang={lang} />
          {cvHref && (
            <a
              href={cvHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden shrink-0 items-center gap-2 rounded-full bg-plum px-4 py-2 text-[0.85rem] font-semibold text-on-plum transition-colors duration-300 hover:bg-ink md:inline-flex"
            >
              <Download size={15} strokeWidth={2} aria-hidden />
              {t.cv.download}
            </a>
          )}
          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-plum hover:text-plum min-[1360px]:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.menu.close : t.menu.open}
            data-menu-toggle
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>

        <nav id="mobile-nav" aria-label={t.menu.mobile} data-mobile-nav className={`${open ? "block" : "hidden"} border-t border-line bg-bg min-[1360px]:hidden`}>
          <div className="page-x mx-auto max-h-[calc(100dvh-72px)] max-w-page overflow-y-auto py-3">
            <ul className="md:columns-2 md:gap-10">
              {navOrder.map((id) => (
                <li key={id} className="break-inside-avoid">
                  <a
                    href={href(id)}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-line py-3.5 font-display text-[1.25rem] text-ink transition-colors hover:text-plum"
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3 pt-5">
              <LangSwitch lang={lang} path={path} className="inline-flex sm:hidden" />
              {cvHref && (
                <a
                  href={cvHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2.5 text-[0.9rem] font-semibold text-on-plum md:hidden"
                >
                  <Download size={15} aria-hidden /> {t.cv.download}
                </a>
              )}
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
