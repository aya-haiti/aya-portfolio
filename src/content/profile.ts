// ─────────────────────────────────────────────────────────────
//  PROFILE: personal information (shared) + localized texts.
//  Files referenced below live in /public. If a file is missing,
//  the matching button is hidden automatically (see lib/files.ts).
// ─────────────────────────────────────────────────────────────
import type { Lang, Localized } from "@/i18n/config";

export const profile = {
  name: "Aya Haiti",
  email: "ayahaiti2005@gmail.com",
  github: "https://github.com/aya-haiti",
  githubHandle: "aya-haiti",
  linkedin: "https://www.linkedin.com/in/aya-haiti-530878365",
  linkedinHandle: "aya-haiti-530878365",
  photo: "/aya-haiti.jpg",
  ogImage: "/og-image.png",
  // One CV per language. Replace the PDFs in /public, keep the names.
  cv: { en: "/Aya_Haiti_CV_EN.pdf", fr: "/Aya_Haiti_CV_FR.pdf" } as Localized,
};

export const profileText: Localized<{
  title: string;
  shortTitle: string;
  tagline: string;
  opportunity: string;
  location: string;
  metaDescription: string;
}> = {
  en: {
    title: "Final-Year Engineering Student · Digital Transformation & Artificial Intelligence",
    shortTitle: "Digital Transformation & AI",
    tagline:
      "I design intelligent digital solutions that automate processes, structure complex information, and solve real-world business and operational problems.",
    opportunity:
      "Open to PFE internships and junior opportunities in Digital Transformation, Artificial Intelligence, Process Automation and Intelligent Systems.",
    location: "Morocco",
    metaDescription:
      "Portfolio of Aya Haiti, Digital Transformation & AI engineering student. Process automation, intelligent systems and AI-powered digital solutions for industrial, business and operational problems.",
  },
  fr: {
    title: "Élève ingénieure en dernière année · Transformation Digitale & Intelligence Artificielle",
    shortTitle: "Transformation Digitale & IA",
    tagline:
      "Je conçois des solutions digitales intelligentes qui automatisent les processus, structurent l’information complexe et répondent à des problèmes métier et opérationnels concrets.",
    opportunity:
      "À la recherche d’un PFE et ouverte aux opportunités junior en Transformation Digitale, Intelligence Artificielle, automatisation des processus et systèmes intelligents.",
    location: "Maroc",
    metaDescription:
      "Portfolio d’Aya Haiti, élève ingénieure en Transformation Digitale & IA. Automatisation des processus, systèmes intelligents et solutions digitales fondées sur l’IA pour des problèmes industriels, métier et opérationnels.",
  },
};

export const aboutText: Localized<{ lead: string; body: string[]; interests: string[] }> = {
  en: {
    lead: "I am a final-year engineering student in Digital Transformation & Artificial Intelligence at ENSA Al Hoceima.",
    body: [
      "My work focuses on digitalizing and automating processes using AI, data and software technologies. I enjoy analyzing complex workflows and transforming them into structured, efficient and measurable digital solutions.",
      "From industrial document processing and engineering data standardization to intelligent platforms, ERP systems and LLM-powered applications, I use technology to solve real operational problems.",
    ],
    interests: [
      "Digital Transformation",
      "Artificial Intelligence",
      "Process Automation",
      "Intelligent Systems",
      "Generative AI & LLM Applications",
      "Data Engineering",
      "Machine Learning",
      "Business Applications / ERP",
    ],
  },
  fr: {
    lead: "Je suis élève ingénieure en dernière année de Transformation Digitale et Intelligence Artificielle à l’ENSA Al Hoceima.",
    body: [
      "Mon travail consiste à digitaliser et automatiser des processus grâce à l’IA, à la donnée et au logiciel. J’aime analyser des workflows complexes et les transformer en solutions digitales structurées, efficaces et mesurables.",
      "Du traitement de documents industriels et de la standardisation de données d’ingénierie aux plateformes intelligentes, aux ERP et aux applications fondées sur les LLM, j’utilise la technologie pour résoudre de vrais problèmes opérationnels.",
    ],
    interests: [
      "Transformation Digitale",
      "Intelligence artificielle",
      "Automatisation des processus",
      "Systèmes intelligents",
      "IA générative & applications LLM",
      "Data Engineering",
      "Machine Learning",
      "Applications métier / ERP",
    ],
  },
};

export const navOrder = [
  "home",
  "about",
  "experience",
  "work",
  "repositories",
  "skills",
  "education",
  "volunteering",
  "contact",
] as const;
export type SectionId = (typeof navOrder)[number];

export const getProfileText = (lang: Lang) => profileText[lang];
