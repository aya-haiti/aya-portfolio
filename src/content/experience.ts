// EXPERIENCE: most recent first. Public-safe wording only:
// no client names, internal documents or confidential figures.
import type { Localized } from "@/i18n/config";

export type Experience = {
  company: string;
  stack: string[];
  projectSlug?: string; // links to a project detail page
  text: Localized<{
    department?: string;
    role: string;
    type: string;
    period: string;
    location?: string;
    summary: string;
    highlights: string[];
  }>;
};

export const experiences: Experience[] = [
  {
    company: "JESA",
    stack: ["Python", "LangChain", "LangGraph", "LangSmith", "Gemini Vision", "RapidFuzz", "Sentence Transformers", "CFIHOS"],
    projectSlug: "cfihos-attribute-extraction",
    text: {
      en: {
        department: "PIM Department",
        role: "AI & Digital Transformation Intern",
        type: "Internship / PFA",
        period: "Jul 2026 – Sep 2026",
        location: "Casablanca · Hybrid",
        summary:
          "Digitalized an industrial document-processing workflow by developing an AI-powered pipeline for extracting, cleaning, standardizing and structuring engineering attributes from heterogeneous technical documents, mapped to CFIHOS for interoperability with BIM and Digital Twin use cases.",
        highlights: [
          "Built the document-processing pipeline that turns unstructured industrial PDF and Excel files into structured engineering information.",
          "Implemented text-layer detection with an OCR / Vision fallback (Gemini Vision).",
          "Cleaned, standardized and deduplicated the extracted attributes.",
          "Mapped attributes to CFIHOS using exact, fuzzy and semantic matching with LLM validation.",
          "Exported structured results to Excel, JSON and a database.",
          "Built an interface to monitor extraction and mapping results.",
          "Orchestrated and traced the workflow with LangChain, LangGraph and LangSmith.",
        ],
      },
      fr: {
        department: "Département PIM",
        role: "Stagiaire IA & Transformation Digitale",
        type: "Stage / PFA",
        period: "Juil. 2026 – Sept. 2026",
        location: "Casablanca · Hybride",
        summary:
          "Digitalisation d’un workflow industriel de traitement documentaire : développement d’un pipeline fondé sur l’IA pour extraire, nettoyer, standardiser et structurer les attributs d’ingénierie de documents techniques hétérogènes, alignés sur CFIHOS pour l’interopérabilité avec les usages BIM et jumeau numérique.",
        highlights: [
          "Développement du pipeline qui transforme des documents industriels PDF et Excel non structurés en informations d’ingénierie structurées.",
          "Détection de la couche texte, avec repli sur l’OCR / Vision (Gemini Vision).",
          "Nettoyage, standardisation et dédoublonnage des attributs extraits.",
          "Mapping des attributs vers CFIHOS : correspondance exacte, approximative et sémantique, avec validation par LLM.",
          "Export des résultats structurés vers Excel, JSON et une base de données.",
          "Interface de suivi des résultats d’extraction et de mapping.",
          "Orchestration et traçage du workflow avec LangChain, LangGraph et LangSmith.",
        ],
      },
    },
  },
  {
    company: "SDCC",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PHP", "MySQL"],
    text: {
      en: {
        department: "Subsidiary of SAMIR",
        role: "Web Development Intern",
        type: "Internship",
        period: "Jul 2025 – Aug 2025",
        location: "Morocco",
        summary: "Development of a web administration interface for managing company content.",
        highlights: [
          "Developed an administrative web interface with Next.js, TypeScript and Tailwind CSS.",
          "Integrated forms and a MySQL database (PHP) to manage news, products and technical information.",
        ],
      },
      fr: {
        department: "Filiale de la SAMIR",
        role: "Stagiaire en développement web",
        type: "Stage",
        period: "Juil. 2025 – Août 2025",
        location: "Maroc",
        summary: "Développement d’une interface web d’administration pour gérer les contenus de l’entreprise.",
        highlights: [
          "Développement d’une interface web d’administration avec Next.js, TypeScript et Tailwind CSS.",
          "Intégration de formulaires et d’une base MySQL (PHP) pour gérer actualités, produits et informations techniques.",
        ],
      },
    },
  },
];
