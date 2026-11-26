import Image from "next/image";
import { ArrowDown, FileText, Mail, MapPin } from "lucide-react";
import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { profile, profileText } from "@/content/profile";
import { publicFile } from "@/lib/files";
import { GithubIcon, LinkedinIcon } from "./icons";
import { DataFlowMotif } from "./visuals/DataFlowMotif";

const btn = "group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[0.92rem] font-semibold transition-all duration-300";

export function Hero({ lang }: { lang: Lang; cvHref?: string }) {
  const t = ui[lang];
  const p = profileText[lang];
  const cvLinks = [
    { lang: "fr", label: "CV Français", href: publicFile(profile.cv.fr), aria: lang === "fr" ? "Ouvrir le CV en français (PDF)" : "Open the French CV (PDF)" },
    { lang: "en", label: "CV English", href: publicFile(profile.cv.en), aria: lang === "fr" ? "Ouvrir le CV en anglais (PDF)" : "Open the English CV (PDF)" },
  ];
  return (
    <section id="home" aria-label={t.nav.home} className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-48 top-16 h-[34rem] w-[34rem] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, rgb(var(--rose) / 0.18), transparent 65%)" }}
      />
      <div className="page-x relative mx-auto grid max-w-page items-center gap-14 pb-20 pt-10 md:pb-28 md:pt-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16">
        <div className="min-w-0">
          <h1 className="animate-enter text-[3.5rem] font-normal leading-[0.95] tracking-[-0.03em] sm:text-[5rem] lg:text-[6.2rem]">
            Aya <em className="font-normal italic text-plum">Haiti</em>
          </h1>
          <p className="mt-6 max-w-[46ch] animate-enter text-[1.05rem] font-semibold leading-snug text-ink [animation-delay:80ms] md:text-[1.2rem]">
            {p.title}
          </p>
          <p className="mt-5 max-w-[38ch] animate-enter font-display text-[1.3rem] leading-[1.4] text-ink [animation-delay:140ms] md:text-[1.5rem]">
            {p.tagline}
          </p>
          <p className="mt-5 flex max-w-[56ch] animate-enter gap-3 text-[0.98rem] text-muted [animation-delay:200ms]">
            <span className="relative mt-[0.55em] flex h-2 w-2 shrink-0" aria-hidden>
              <span className="absolute inline-flex h-full w-full rounded-full bg-sage opacity-50 motion-safe:animate-ping [animation-iteration-count:3]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
            </span>
            {p.opportunity}
          </p>

          <div className="mt-9 flex animate-enter flex-wrap gap-3 [animation-delay:260ms]">
            <a href="#work" className={`${btn} border-plum bg-plum text-on-plum hover:border-ink hover:bg-ink`}>
              {t.hero.viewProjects}
              <ArrowDown size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
            </a>
            {/* Both CV versions, whatever the page language. The PDF opens in the browser's viewer
                (view + download on mobile and desktop); `download` is not forced so phones can preview it. */}
            {cvLinks.map((c) =>
              c.href ? (
                <a
                  key={c.lang}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  hrefLang={c.lang}
                  type="application/pdf"
                  aria-label={c.aria}
                  className={`${btn} min-h-[44px] border-ink/25 text-ink hover:border-plum hover:text-plum`}
                >
                  <FileText size={16} aria-hidden /> {c.label}
                </a>
              ) : null,
            )}
            <a href="#contact" className={`${btn} border-transparent px-2 text-ink hover:text-plum`}>
              <span className="link-underline">{t.hero.contact}</span>
            </a>
          </div>

          <ul className="mt-10 flex animate-enter flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-[0.9rem] text-muted [animation-delay:320ms]">
            <li className="inline-flex items-center gap-2">
              <MapPin size={15} className="text-rose" aria-hidden /> {p.location}
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 transition-colors hover:text-plum">
                <GithubIcon size={15} /> <span className="link-underline">GitHub</span>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 transition-colors hover:text-plum">
                <LinkedinIcon size={15} /> <span className="link-underline">LinkedIn</span>
              </a>
            </li>
            <li className="min-w-0">
              <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-2 break-all transition-colors hover:text-plum">
                <Mail size={15} className="shrink-0" aria-hidden /> <span className="link-underline">{profile.email}</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Arched portrait + data-flow motif (signature) */}
        <figure className="relative mx-auto w-full max-w-[18rem] animate-enter [animation-delay:160ms] sm:max-w-[20rem] lg:max-w-[22rem]">
          <DataFlowMotif />
          <div className="relative">
            <div aria-hidden className="absolute -inset-3 translate-x-4 translate-y-4 rounded-t-full border border-plum/35" />
            <div className="relative overflow-hidden rounded-t-full bg-blush">
              {/* Replace /public/aya-haiti.jpg to change the photo */}
              <Image
                src={profile.photo}
                alt={t.hero.photoAlt}
                width={900}
                height={900}
                priority
                sizes="(min-width: 1024px) 352px, (min-width: 640px) 320px, 288px"
                className="aspect-[4/5] w-full object-cover object-[50%_20%]"
              />
            </div>
          </div>
          <figcaption className="mt-9 flex items-center justify-between text-[0.8rem] text-muted">
            <span>ENSA Al Hoceima</span>
            <span className="mx-4 h-px flex-1 bg-line" aria-hidden />
            <span>2022 – 2027</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
