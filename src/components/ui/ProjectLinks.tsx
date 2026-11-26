import { Download, ExternalLink } from "lucide-react";
import type { Lang } from "@/i18n/config";
import type { ProjectLink } from "@/content/projects";

// Live demo / download buttons. Same pill shape as the existing GitHub button,
// with a soft plum fill for live demos so recruiters spot them first.
// min-h-[44px] keeps every button comfortable to tap on a phone.
const base =
  "inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-[0.9rem] font-semibold transition-all duration-300 hover:-translate-y-0.5";
const styles = {
  demo: "border border-plum/40 bg-blush text-plum hover:border-plum hover:bg-plum hover:text-on-plum",
  download: "border border-ink/25 text-ink hover:border-plum hover:text-plum",
};

export function ProjectLinks({ links, lang, size = "md" }: { links?: ProjectLink[]; lang: Lang; size?: "md" | "sm" }) {
  if (!links?.length) return null;
  return (
    <>
      {links.map((l) => {
        const Icon = l.kind === "download" ? Download : ExternalLink;
        return (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${base} ${styles[l.kind]} ${size === "sm" ? "px-4 text-[0.86rem]" : ""}`}
          >
            <Icon size={15} aria-hidden /> {l.label[lang]}
          </a>
        );
      })}
    </>
  );
}
