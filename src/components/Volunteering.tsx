import { FileText, HeartHandshake } from "lucide-react";
import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { volunteering as v } from "@/content/education";
import { Section } from "./ui/Section";

export function Volunteering({ lang, certificateHref }: { lang: Lang; certificateHref?: string }) {
  const t = ui[lang].sections.volunteering;
  const x = v.text[lang];
  return (
    <Section id="volunteering" label={t.label} title={t.title}>
      <div data-reveal className="grid gap-3 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
        <p className="text-[0.92rem] font-semibold text-plum lg:pt-2">{x.period}</p>
        <div className="grid gap-6 rounded-[1.4rem] bg-blush p-6 sm:grid-cols-[auto_minmax(0,1fr)] md:gap-8 md:p-9">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-surface text-plum" aria-hidden>
            <HeartHandshake size={24} strokeWidth={1.6} />
          </span>
          <div className="min-w-0">
            <h3 className="text-[1.6rem] font-medium leading-tight">{v.organization}</h3>
            <p className="mt-1 font-semibold text-ink">{x.role}</p>
            <p className="text-[0.9rem] text-muted">{x.place}</p>
            <p className="mt-4 max-w-[60ch] text-ink/85">{x.contribution}</p>
            {certificateHref && (
              <a
                href={certificateHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-plum/50 bg-surface px-5 py-2.5 text-[0.9rem] font-semibold text-plum transition-colors duration-300 hover:border-plum hover:bg-plum hover:text-on-plum"
              >
                <FileText size={16} aria-hidden /> {t.certificate}
              </a>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
