import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Lang, localePath } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { experiences } from "@/content/experience";
import { Section } from "./ui/Section";
import { StackList } from "./ui/Tags";

export function Experience({ lang }: { lang: Lang }) {
  const t = ui[lang].sections.experience;
  return (
    <Section id="experience" label={t.label} title={t.title}>
      <ol>
        {experiences.map((e, idx) => {
          const x = e.text[lang];
          return (
            <li key={e.company} data-reveal className="grid gap-4 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
              <div className="lg:pt-1.5">
                <p className="text-[0.92rem] font-semibold text-plum">{x.period}</p>
                <p className="mt-1 text-[0.85rem] text-muted">{x.type}</p>
                {x.location && <p className="text-[0.85rem] text-muted">{x.location}</p>}
              </div>

              <div className={`relative border-l border-line pl-7 md:pl-10 ${idx < experiences.length - 1 ? "pb-14" : ""}`}>
                <span aria-hidden className="absolute -left-[5px] top-3 h-[9px] w-[9px] rounded-full bg-plum ring-4 ring-bg" />
                <h3 className="text-[1.7rem] font-medium leading-tight tracking-[-0.01em]">
                  {e.company}
                  {x.department && <span className="ml-2 font-sans text-[0.95rem] font-medium text-muted">· {x.department}</span>}
                </h3>
                <p className="mt-1 font-semibold text-ink">{x.role}</p>
                <p className="mt-4 max-w-[64ch] text-muted">{x.summary}</p>
                <ul className="mt-5 grid max-w-[68ch] gap-2">
                  {x.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-[0.98rem]">
                      <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-rose" />
                      {h}
                    </li>
                  ))}
                </ul>
                <StackList items={e.stack} className="mt-6" />
                {e.projectSlug && (
                  <Link
                    href={localePath(lang, `/projects/${e.projectSlug}`)}
                    className="group mt-6 inline-flex items-center gap-1.5 text-[0.92rem] font-semibold text-plum"
                  >
                    <span className="link-underline">{t.caseStudy}</span>
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
