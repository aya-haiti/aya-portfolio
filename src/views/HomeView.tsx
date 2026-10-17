import type { Lang } from "@/i18n/config";
import { profile } from "@/content/profile";
import { volunteering } from "@/content/education";
import { publicFile } from "@/lib/files";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { OtherRepositories } from "@/components/OtherRepositories";
import { RevealObserver } from "@/components/RevealObserver";
import { SelectedWork } from "@/components/SelectedWork";
import { Skills } from "@/components/Skills";
import { Volunteering } from "@/components/Volunteering";

export function HomeView({ lang }: { lang: Lang }) {
  // Checked at build time: a missing file hides its button instead of showing a broken link.
  const cvHref = publicFile(profile.cv[lang]);
  const certificateHref = publicFile(volunteering.certificate);
  return (
    <>
      <Header lang={lang} path="/" cvHref={cvHref} />
      <main id="main">
        <Hero lang={lang} cvHref={cvHref} />
        <About lang={lang} />
        <Experience lang={lang} />
        <SelectedWork lang={lang} />
        <OtherRepositories lang={lang} />
        <Skills lang={lang} />
        <Education lang={lang} />
        <Volunteering lang={lang} certificateHref={certificateHref} />
        <Contact lang={lang} cvHref={cvHref} />
      </main>
      <Footer lang={lang} />
      <RevealObserver />
    </>
  );
}
