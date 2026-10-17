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
    title: "Final-Year Engineering Student · AI, Data & Digital Transformation",
    shortTitle: "AI · Data · Digital Transformation",
    tagline: "I build intelligent systems that transform complex data into actionable solutions.",
    opportunity:
      "Open to PFE internships and junior opportunities in AI, Data Engineering, LLM applications and Digital Transformation.",
    location: "Morocco",
    metaDescription:
      "Portfolio of Aya Haiti, final-year engineering student in AI, Data and Digital Transformation. Projects in industrial AI, data engineering, LLM applications and machine learning.",
  },
  fr: {
    title: "Élève ingénieure en dernière année · IA, Data & Transformation Digitale",
    shortTitle: "IA · Data · Transformation Digitale",
    tagline: "Je conçois des systèmes intelligents qui transforment des données complexes en solutions concrètes.",
    opportunity:
      "À la recherche d’un PFE et ouverte aux opportunités junior en IA, Data Engineering, applications LLM et Transformation Digitale.",
    location: "Maroc",
    metaDescription:
      "Portfolio d’Aya Haiti, élève ingénieure en dernière année en IA, Data et Transformation Digitale. Projets en IA industrielle, data engineering, applications LLM et machine learning.",
  },
};

export const aboutText: Localized<{ lead: string; body: string[]; interests: string[] }> = {
  en: {
    lead: "I am a final-year engineering student in Digital Transformation & Artificial Intelligence at ENSA Al Hoceima.",
    body: [
      "My work sits where AI meets data: automating document understanding, building data pipelines, and designing LLM applications that stay measurable and traceable.",
      "I like taking a complex technical problem and turning it into a structured system that people can actually use, from an engineering team working with equipment data to a platform matching candidates and job offers.",
    ],
    interests: [
      "Artificial Intelligence",
      "Data Engineering",
      "LLM applications",
      "Machine Learning",
      "Computer Vision",
      "Automation",
      "IoT",
      "Software systems",
    ],
  },
  fr: {
    lead: "Je suis élève ingénieure en dernière année de Transformation Digitale et Intelligence Artificielle à l’ENSA Al Hoceima.",
    body: [
      "Mon travail se situe à la rencontre de l’IA et de la donnée : automatiser la compréhension de documents, construire des pipelines de données et concevoir des applications LLM qui restent mesurables et traçables.",
      "J’aime partir d’un problème technique complexe et en faire un système structuré, réellement utilisable, qu’il s’agisse d’une équipe d’ingénierie qui exploite des données d’équipements ou d’une plateforme qui rapproche candidats et offres d’emploi.",
    ],
    interests: [
      "Intelligence artificielle",
      "Data Engineering",
      "Applications LLM",
      "Machine Learning",
      "Vision par ordinateur",
      "Automatisation",
      "IoT",
      "Systèmes logiciels",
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
