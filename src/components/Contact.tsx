import { ArrowUpRight, Download, Mail } from "lucide-react";
import type { ReactNode } from "react";
import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { profile } from "@/content/profile";
import { CopyEmail } from "./CopyEmail";
import { GithubIcon, LinkedinIcon } from "./icons";

function Row({ href, icon, label, value }: { href: string; icon: ReactNode; label: string; value: string }) {
  return (
    <li>
      <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-4">
        <span className="text-plum">{icon}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.8rem] text-muted">{label}</span>
          <span className="block truncate font-semibold text-ink transition-colors duration-300 group-hover:text-plum">{value}</span>
        </span>
        <ArrowUpRight
          size={18}
          className="shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-plum"
          aria-hidden
        />
      </a>
    </li>
  );
}

export function Contact({ lang, cvHref }: { lang: Lang; cvHref?: string }) {
  const t = ui[lang];
  const c = t.sections.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
      <div className="page-x mx-auto max-w-page py-20 md:py-28">
        <div data-reveal className="relative overflow-hidden rounded-[2rem] border border-line bg-surface px-6 py-12 md:px-14 md:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgb(var(--plum) / 0.16), transparent 70%)" }}
          />
          <p className="label">{c.label}</p>
          <h2 id="contact-title" className="mt-4 max-w-[18ch] text-[2.3rem] font-normal leading-[1.06] tracking-[-0.02em] md:text-[3.5rem]">
            {c.title}
          </h2>
          <p className="mt-5 max-w-[56ch] text-muted">{c.text}</p>

          <div className="relative mt-10 grid gap-6 md:grid-cols-2 md:gap-10">
            <div className="min-w-0 self-start rounded-2xl bg-blush p-5 md:p-6">
              <p className="inline-flex items-center gap-2 text-[0.85rem] font-semibold text-plum">
                <Mail size={16} aria-hidden /> {c.email}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a id="contact-email" href={`mailto:${profile.email}`} className="link-underline break-all font-display text-[1.3rem] text-ink md:text-[1.5rem]">
                  {profile.email}
                </a>
                <CopyEmail email={profile.email} labels={{ copy: c.copy, copied: c.copied }} />
              </div>
            </div>
            <ul className="grid content-start divide-y divide-line border-y border-line">
              <Row href={profile.linkedin} icon={<LinkedinIcon size={18} />} label="LinkedIn" value={`linkedin.com/in/${profile.linkedinHandle}`} />
              <Row href={profile.github} icon={<GithubIcon size={18} />} label="GitHub" value={`github.com/${profile.githubHandle}`} />
              {cvHref && <Row href={cvHref} icon={<Download size={18} aria-hidden />} label={t.cv.resume} value={t.cv.file} />}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
