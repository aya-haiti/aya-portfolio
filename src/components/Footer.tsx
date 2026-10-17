import { type Lang, localePath } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { profile, profileText } from "@/content/profile";

export function Footer({ lang, onHome = true }: { lang: Lang; onHome?: boolean }) {
  const t = ui[lang].footer;
  return (
    <footer className="border-t border-line">
      <div className="page-x mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 py-8 text-[0.88rem] text-muted">
        <p>
          © {new Date().getFullYear()} <span className="font-display text-ink">{profile.name}</span> · {profileText[lang].shortTitle}
        </p>
        <div className="flex gap-5">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-plum">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-plum">LinkedIn</a>
          <a href={onHome ? "#home" : localePath(lang, "/")} className="link-underline hover:text-plum">{onHome ? t.top : t.home}</a>
        </div>
      </div>
    </footer>
  );
}
