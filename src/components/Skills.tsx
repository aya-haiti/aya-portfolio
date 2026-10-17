import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { skillGroups, spokenLanguages } from "@/content/skills";
import { Section } from "./ui/Section";

export function Skills({ lang }: { lang: Lang }) {
  const t = ui[lang].sections.skills;
  return (
    <Section id="skills" label={t.label} title={t.title}>
      <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <div key={g.title.en} data-reveal style={{ ["--d" as string]: `${(i % 3) * 80}ms` }} className="border-t border-ink/70 pt-4">
            <h3 className="font-sans text-[0.95rem] font-bold text-ink">{g.title[lang]}</h3>
            <ul className="mt-3 flex flex-wrap gap-x-1 gap-y-1.5 text-[0.98rem] text-muted">
              {g.items.map((s, j) => {
                const name = typeof s === "string" ? s : typeof s.name === "string" ? s.name : s.name[lang];
                const note = typeof s === "string" ? undefined : s.note?.[lang];
                return (
                  <li key={name}>
                    {name}
                    {note && <span className="text-[0.85rem] text-steel"> ({note})</span>}
                    {j < g.items.length - 1 && <span className="ml-1 text-rose" aria-hidden>/</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <div data-reveal style={{ ["--d" as string]: "160ms" }} className="border-t border-ink/70 pt-4">
          <h3 className="font-sans text-[0.95rem] font-bold text-ink">{t.languages}</h3>
          <ul className="mt-3 grid gap-1.5 text-[0.98rem]">
            {spokenLanguages.map((l) => (
              <li key={l.name.en} className="flex justify-between gap-4 border-b border-line pb-1.5 last:border-0">
                <span className="text-ink">{l.name[lang]}</span>
                <span className="text-muted">{l.level[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
