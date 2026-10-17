import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { education } from "@/content/education";
import { Section } from "./ui/Section";

export function Education({ lang }: { lang: Lang }) {
  const t = ui[lang].sections.education;
  return (
    <Section id="education" label={t.label} title={t.title}>
      <ol className="grid gap-10">
        {education.map((e, i) => {
          const x = e.text[lang];
          return (
            <li key={e.school} data-reveal className="grid gap-3 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
              <p className="text-[0.92rem] font-semibold text-plum lg:pt-2">{e.period}</p>
              <div className={i === 0 ? "rounded-[1.4rem] border border-line bg-surface p-6 md:p-9" : "px-1 md:px-2"}>
                <h3 className={i === 0 ? "text-[1.8rem] font-medium leading-tight" : "text-[1.3rem] font-medium"}>{e.school}</h3>
                <p className="mt-1 text-[0.9rem] text-muted">{x.place}</p>
                <p className="mt-3 font-semibold text-ink">{x.degree}</p>
                {x.status && (
                  <p className="mt-3 inline-flex items-center gap-2 text-[0.88rem] text-muted">
                    <span className="h-2 w-2 rounded-full bg-sage" aria-hidden /> {x.status}
                  </p>
                )}
                {x.coursework && (
                  <div className="mt-6 border-t border-line pt-5">
                    <p className="label">{t.coursework}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {x.coursework.map((c) => (
                        <li key={c} className="rounded-full border border-line px-3.5 py-1 text-[0.88rem] text-ink">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
