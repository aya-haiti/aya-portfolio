// SKILLS: grouped lists. Each tool appears once.
import type { Localized } from "@/i18n/config";

export type SkillItem = string | { name: string; note: Localized };

export const skillGroups: { title: Localized; items: SkillItem[] }[] = [
  { title: { en: "Programming", fr: "Programmation" }, items: ["Python", "Java", "C", "SQL", "JavaScript", "TypeScript"] },
  {
    title: { en: "AI & Machine Learning", fr: "IA & Machine Learning" },
    items: ["scikit-learn", "PyTorch", "TensorFlow", "OpenCV", "Dlib", "Random Forest"],
  },
  {
    title: { en: "NLP & Generative AI", fr: "NLP & IA générative" },
    items: ["LangChain", "LangGraph", "LangSmith", "Gemini", "Hugging Face", "FLAN-T5", "FAISS", "BM25", "Cross-Encoder", "Sentence Transformers"],
  },
  {
    title: { en: "Data Engineering", fr: "Data Engineering" },
    items: ["Pandas", "NumPy", "Apache Airflow", "MinIO", "PostgreSQL", "ETL", "Power BI"],
  },
  {
    title: { en: "Big Data", fr: "Big Data" },
    // Studied academically, not used in a complete production project.
    items: [{ name: "Hadoop", note: { en: "academic coursework", fr: "notions académiques" } }],
  },
  { title: { en: "Digital Transformation / ERP", fr: "Transformation Digitale / ERP" }, items: ["Odoo 16"] },
  {
    title: { en: "Development & Deployment", fr: "Développement & déploiement" },
    // TypeScript is already listed under Programming.
    items: ["Docker", "Git", "GitHub", "Next.js", "PHP", "MySQL"],
  },
];

export const spokenLanguages: { name: Localized; level: Localized }[] = [
  { name: { en: "Arabic", fr: "Arabe" }, level: { en: "Native", fr: "Langue maternelle" } },
  { name: { en: "French", fr: "Français" }, level: { en: "Fluent", fr: "Courant" } },
  { name: { en: "English", fr: "Anglais" }, level: { en: "Fluent", fr: "Courant" } },
];
