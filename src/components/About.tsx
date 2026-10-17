import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { aboutText } from "@/content/profile";
import { Section } from "./ui/Section";

export function About({ lang }: { lang: Lang }) {
  const t = ui[lang].sections.about;
  const a = aboutText[lang];
  return (
    <Section id="about" label={t.label} title={t.title}>
      <div className="grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
        <div className="hidden lg:block" />
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:gap-16">
          <div data-reveal className="max-w-[60ch]">
            <p className="font-display text-[1.45rem] leading-[1.45] text-ink md:text-[1.6rem]">{a.lead}</p>
            {a.body.map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 text-muted">
                {p}
              </p>
            ))}
          </div>
          <div data-reveal style={{ ["--d" as string]: "120ms" }}>
            <p className="label">{t.interests}</p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {a.interests.map((i) => (
                <li key={i} className="flex items-center gap-3 py-2.5 text-[0.95rem]">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose" aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
