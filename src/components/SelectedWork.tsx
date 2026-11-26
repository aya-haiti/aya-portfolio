import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { type Lang, localePath } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { projects } from "@/content/projects";
import { Section } from "./ui/Section";
import { CategoryTags, CollabBadge, StackList } from "./ui/Tags";
import { ProjectVisual } from "./visuals";
import { GithubIcon } from "./icons";
import { ProjectLinks } from "./ui/ProjectLinks";

export function SelectedWork({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const s = t.sections.work;
  return (
    <Section id="work" label={s.label} title={s.title} intro={s.intro}>
      <div className="divide-y divide-line">
        {projects.map((p, i) => {
          const x = p.text[lang];
          const flip = i % 2 === 1;
          const detail = localePath(lang, `/projects/${p.slug}`);
          return (
            <article
              key={p.slug}
              aria-labelledby={`p-${p.slug}`}
              className="grid items-center gap-10 py-14 first:pt-0 last:pb-0 md:py-20 lg:grid-cols-2 lg:gap-16"
            >
              <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
                <div data-reveal className="flex items-baseline gap-4">
                  <span className="font-display text-[3.3rem] italic leading-none text-rose md:text-[4.1rem]" aria-hidden>
                    {p.number}
                  </span>
                  <span className="h-px flex-1 bg-line" aria-hidden />
                  <span className="text-[0.85rem] text-muted">{p.year}</span>
                </div>
                <div data-reveal style={{ ["--d" as string]: "80ms" }}>
                  <p className="mt-6 text-[0.86rem] font-medium text-muted">{x.context}</p>
                  <h3 id={`p-${p.slug}`} className="mt-2 text-[1.75rem] font-medium leading-[1.14] tracking-[-0.015em] [overflow-wrap:anywhere] md:text-[2.2rem]">
                    {x.title}
                  </h3>
                  <p className="mt-4 max-w-[56ch] text-muted">{x.summary}</p>
                </div>
                <div data-reveal style={{ ["--d" as string]: "160ms" }}>
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <CategoryTags items={x.categories} />
                    {p.kind === "collaborative" && <CollabBadge text={t.project.collaborative} />}
                  </div>
                  <StackList items={p.stack} className="mt-4" />
                  {p.keyResult && (
                    <div className="mt-6 max-w-[56ch] border-l-2 border-plum pl-4">
                      <p className="font-display text-[1.25rem] leading-snug text-ink md:text-[1.4rem]">{p.keyResult.value[lang]}</p>
                      <p className="mt-1 text-[0.82rem] text-muted">{p.keyResult.note[lang]}</p>
                    </div>
                  )}
                </div>
                <div data-reveal style={{ ["--d" as string]: "240ms" }} className="mt-7 flex flex-wrap items-center gap-3">
                  <ProjectLinks links={p.links} lang={lang} />
                  {p.github ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/25 px-5 py-2.5 text-[0.9rem] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-plum hover:text-plum"
                    >
                      <GithubIcon size={15} /> {t.project.github}
                    </a>
                  ) : p.links?.length ? null : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-4 py-2.5 text-[0.85rem] text-muted">
                      <Lock size={14} aria-hidden /> {t.project.confidential}
                    </span>
                  )}
                  <Link
                    href={detail}
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-[0.9rem] font-semibold text-on-plum transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink"
                  >
                    {t.project.details}
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </div>
              </div>

              <div data-reveal style={{ ["--d" as string]: "120ms" }} className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>
                <Link href={detail} aria-label={`${x.title}: ${t.project.viewDetailsOf}`} className="group block">
                  <ProjectVisual visual={p.visual} label={x.title} caption={x.visualCaption} lang={lang} zoom />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
