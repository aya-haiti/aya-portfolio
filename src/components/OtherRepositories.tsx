import { ArrowUpRight } from "lucide-react";
import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { repositories } from "@/content/repositories";
import { Section } from "./ui/Section";
import { StackList } from "./ui/Tags";
import { GithubIcon } from "./icons";
import { ProjectLinks } from "./ui/ProjectLinks";

export function OtherRepositories({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const s = t.sections.repositories;
  return (
    <Section id="repositories" label={s.label} title={s.title}>
      <ul className="border-t border-line">
        {repositories.map((r, i) => {
          const x = r.text[lang];
          return (
            <li key={r.title} data-reveal style={{ ["--d" as string]: `${i * 60}ms` }} className="border-b border-line">
              <a
                href={r.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative isolate grid gap-x-8 gap-y-2 py-7 transition-colors duration-300 sm:grid-cols-[3rem_minmax(0,1fr)] lg:grid-cols-[3.5rem_minmax(0,1fr)_13rem_6rem] lg:items-baseline"
              >
                {/* hover wash */}
                <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-3 -right-3 -z-10 rounded-xl bg-blush/0 transition-colors duration-300 group-hover:bg-blush/60 lg:-left-4 lg:-right-4" />
                <span className="font-display text-[1.35rem] italic text-rose transition-colors duration-300 group-hover:text-plum">{r.number}</span>
                <span className="min-w-0 transition-transform duration-300 group-hover:translate-x-1">
                  <span className="block font-display text-[1.32rem] leading-snug text-ink transition-colors duration-300 group-hover:text-plum">
                    {r.title}
                  </span>
                  <span className="mt-1.5 block max-w-[62ch] text-[0.95rem] text-muted">{x.summary}</span>
                  <StackList items={r.stack} className="mt-3" />
                </span>
                <span className="flex flex-wrap items-center gap-2 sm:col-start-2 lg:col-start-auto lg:block">
                  <span className="inline-block rounded-full bg-blush px-2.5 py-1 text-[0.76rem] font-semibold text-plum">{x.category}</span>
                  {r.collaborative && (
                    <span className="block text-[0.78rem] text-muted lg:mt-2">{t.project.collaborative}</span>
                  )}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-ink sm:col-start-2 lg:col-start-auto lg:justify-self-end">
                  <GithubIcon size={14} className="text-muted transition-colors group-hover:text-plum" />
                  <span className="link-underline">{t.project.github}</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-plum"
                    aria-hidden
                  />
                </span>
              </a>
              {r.links?.length ? (
                <div className="-mt-3 flex flex-wrap gap-2.5 pb-7 sm:pl-[calc(3rem+2rem)] lg:pl-[calc(3.5rem+2rem)]">
                  <ProjectLinks links={r.links} lang={lang} size="sm" />
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
