import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { type Lang, localePath } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { type Project, projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { publicFile } from "@/lib/files";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { GithubIcon } from "@/components/icons";
import { RevealObserver } from "@/components/RevealObserver";
import { CategoryTags, CollabBadge } from "@/components/ui/Tags";
import { ProjectLinks } from "@/components/ui/ProjectLinks";
import { ProjectVisual } from "@/components/visuals";

/** "0.6696" → "0,6696" and "8,000+" → "8 000+" in French. */
function localNumber(v: string, lang: Lang) {
  if (lang !== "fr") return v;
  if (/^\d+\.\d+$/.test(v)) return v.replace(".", ",");
  return v.replace(/(\d),(\d{3})/g, "$1 $2");
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section data-reveal className="grid gap-3 border-t border-line py-9 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
      <h2 className="font-sans text-[0.95rem] font-bold text-plum">{title}</h2>
      <div className="min-w-0 max-w-[64ch]">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-rose" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectView({ lang, project: p }: { lang: Lang; project: Project }) {
  const t = ui[lang];
  const b = t.project.blocks;
  const x = p.text[lang];
  const idx = projects.findIndex((q) => q.slug === p.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const path = `/projects/${p.slug}`;
  const cvHref = publicFile(profile.cv[lang]);

  return (
    <>
      <Header lang={lang} path={path} cvHref={cvHref} />
      <main id="main">
        <article className="page-x mx-auto max-w-page pb-20 pt-10 md:pt-14">
          <Link href={`${localePath(lang, "/")}#work`} className="group inline-flex items-center gap-2 text-[0.9rem] font-semibold text-muted transition-colors hover:text-plum">
            <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden /> {t.project.allProjects}
          </Link>

          <header className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
            <div className="min-w-0 animate-enter">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-[4rem] italic leading-none text-rose md:text-[5.4rem]" aria-hidden>
                  {p.number}
                </span>
                <span className="text-[0.88rem] text-muted">{x.context}</span>
              </div>
              <h1 className="mt-5 text-[2.3rem] font-normal leading-[1.05] tracking-[-0.025em] [overflow-wrap:anywhere] md:text-[3.4rem]">{x.title}</h1>
              <p className="mt-6 max-w-[60ch] text-[1.1rem] text-muted">{x.summary}</p>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <CategoryTags items={x.categories} />
                {p.kind === "collaborative" && <CollabBadge text={t.project.collaborative} />}
              </div>
            </div>

            <dl className="grid content-start gap-5 rounded-[1.4rem] border border-line bg-surface p-6 text-[0.92rem] animate-enter [animation-delay:120ms]">
              <div>
                <dt className="text-muted">{t.project.year}</dt>
                <dd className="font-semibold">{p.year}</dd>
              </div>
              <div>
                <dt className="text-muted">{t.project.context}</dt>
                <dd className="font-semibold">{x.context}</dd>
              </div>
              <div>
                <dt className="text-muted">{t.project.stack}</dt>
                <dd className="mt-1 font-semibold leading-relaxed">{p.stack.join(", ")}</dd>
              </div>
              <div className="flex flex-wrap gap-2.5 border-t border-line pt-5">
                <ProjectLinks links={p.links} lang={lang} size="sm" />
                {p.github ? (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-plum px-4 py-2.5 font-semibold text-on-plum transition-colors duration-300 hover:bg-ink"
                  >
                    <GithubIcon size={15} /> {t.project.viewOnGithub}
                  </a>
                ) : p.links?.length ? null : (
                  <p className="inline-flex items-center gap-2 text-muted">
                    <Lock size={15} className="shrink-0" aria-hidden /> {t.project.confidential}
                  </p>
                )}
              </div>
            </dl>
          </header>

          <div data-reveal className="mx-auto mt-14 max-w-[56rem]">
            <ProjectVisual visual={p.visual} label={x.title} caption={x.visualCaption} lang={lang} />
          </div>

          <div className="mt-16">
            <Block title={b.overview}>
              <p>{x.overview}</p>
            </Block>
            <Block title={b.problem}>
              <p>{x.problem}</p>
            </Block>
            {x.contribution && x.contribution.length > 0 && (
              <Block title={b.contribution}>
                <List items={x.contribution} />
              </Block>
            )}
            <Block title={b.approach}>
              <List items={x.approach} />
            </Block>
            <Block title={b.architecture}>
              <ol className="flex flex-wrap items-center gap-2">
                {x.pipeline.map((s, i) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="rounded-full bg-blush px-3 py-1 text-[0.85rem] font-semibold text-plum">{s}</span>
                    {i < x.pipeline.length - 1 && <ArrowRight size={14} className="text-rose" aria-hidden />}
                  </li>
                ))}
              </ol>
            </Block>
            <Block title={b.technologies}>
              <ul className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line px-3.5 py-1 text-[0.9rem]">
                    {s}
                  </li>
                ))}
              </ul>
            </Block>
            <Block title={b.results}>
              {p.keyResult && (
                <div className="mb-6 border-l-2 border-plum pl-4">
                  <p className="font-display text-[1.5rem] leading-snug text-ink">{p.keyResult.value[lang]}</p>
                  <p className="mt-1 text-[0.88rem] text-muted">{p.keyResult.note[lang]}</p>
                </div>
              )}
              {p.metrics && (
                <dl className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {p.metrics.map((m) => (
                    <div key={m.label.en} className="flex flex-col-reverse border-t-2 border-plum pt-3">
                      <dt className="mt-2 text-[0.85rem] text-muted">{m.label[lang]}</dt>
                      <dd className="font-display text-[2rem] leading-none text-ink">{localNumber(m.value, lang)}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <List items={x.results} />
            </Block>
            {p.team && p.team.length > 0 && (
              <Block title={b.team}>
                <p className="text-[0.95rem] text-muted">{p.team.join(" · ")}</p>
                {p.supervisor && (
                  <p className="mt-2 text-[0.95rem] text-muted">
                    {t.project.supervisor}{lang === "fr" ? "\u00A0: " : ": "}{p.supervisor}
                  </p>
                )}
              </Block>
            )}
            <Block title={b.lessons}>
              <List items={x.lessons} />
            </Block>
            <Block title={b.visuals}>
              <p className="text-muted">{p.visualsNote?.[lang] ?? t.project.visualsNote}</p>
            </Block>
            <Block title={b.links}>
              <ul className="grid gap-2">
                {p.links?.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-underline font-semibold text-plum">
                      {l.label[lang]}
                    </a>
                  </li>
                ))}
                {p.github && (
                  <li>
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="link-underline font-semibold text-plum">
                      {t.project.links.repo}
                    </a>
                  </li>
                )}
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline font-semibold text-plum">
                    {t.project.links.linkedin}
                  </a>
                </li>
                <li>
                  <Link href={`${localePath(lang, "/")}#contact`} className="link-underline font-semibold text-plum">
                    {t.project.links.contact}
                  </Link>
                </li>
              </ul>
            </Block>
          </div>

          <nav aria-label={t.sections.work.label} className="mt-10 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
            {[prev, next].map((q, i) => (
              <Link
                key={q.slug}
                href={localePath(lang, `/projects/${q.slug}`)}
                className={`group rounded-2xl border border-line p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-plum ${i ? "sm:text-right" : ""}`}
              >
                <span className="text-[0.82rem] text-muted">
                  {i ? t.project.next : t.project.previous} · {q.number}
                </span>
                <span className="mt-1 block font-display text-[1.2rem] text-ink transition-colors group-hover:text-plum">{q.text[lang].title}</span>
              </Link>
            ))}
          </nav>
        </article>
      </main>
      <Footer lang={lang} onHome={false} />
      <RevealObserver />
    </>
  );
}
