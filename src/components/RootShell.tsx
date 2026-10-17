import type { Viewport } from "next";
import type { ReactNode } from "react";
import { type Lang, htmlLang } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { display, sans } from "@/lib/fonts";
import "@/app/globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F3" },
    { media: "(prefers-color-scheme: dark)", color: "#1C1924" },
  ],
};

// Runs before first paint: applies the saved theme (no flash) and enables reveal animations.
const bootScript = `(function(){try{var r=document.documentElement,c=r.classList,t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;c.toggle('dark',d);c.toggle('light',!d);if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){c.add('motion');setTimeout(function(){if(!c.contains('reveal-ready'))c.add('reveal-all')},2500);}}catch(e){}})();`;

export function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={htmlLang[lang]} suppressHydrationWarning className={`${display.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-plum focus:px-4 focus:py-2 focus:text-on-plum"
        >
          {ui[lang].skip}
        </a>
        {children}
      </body>
    </html>
  );
}
